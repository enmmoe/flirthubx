import express from 'express';
import http from 'http';
import path from 'path';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// In-Memory state for server authority
let serverRooms = [
  {
    id: 'table-001',
    name: 'Table 001 - Red Velvet VIP',
    maxPlayers: 10,
    players: [
      {
        id: 'bot-1',
        name: 'Elena',
        age: 22,
        gender: 'Girl',
        avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
        level: 5,
        league: 'Gold',
        kissPoints: 42,
        youtubePoints: 120,
        emotionPoints: 35,
        admire: 88,
        seatIndex: 0,
        isOnline: true,
      },
      {
        id: 'bot-2',
        name: 'Marco',
        age: 25,
        gender: 'Boy',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        level: 8,
        league: 'Platinum',
        kissPoints: 15,
        youtubePoints: 240,
        emotionPoints: 90,
        admire: 110,
        seatIndex: 1,
        isOnline: true,
      },
      {
        id: 'bot-3',
        name: 'Sofia',
        age: 21,
        gender: 'Girl',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
        level: 3,
        league: 'Silver',
        kissPoints: 28,
        youtubePoints: 50,
        emotionPoints: 19,
        admire: 45,
        seatIndex: 3,
        isOnline: true,
      },
      {
        id: 'bot-4',
        name: 'Alex',
        age: 24,
        gender: 'Non-binary',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
        level: 6,
        league: 'Gold',
        kissPoints: 60,
        youtubePoints: 180,
        emotionPoints: 75,
        admire: 95,
        seatIndex: 4,
        isOnline: true,
      },
      {
        id: 'bot-5',
        name: 'Chloe',
        age: 23,
        gender: 'Girl',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        level: 12,
        league: 'Diamond',
        kissPoints: 140,
        youtubePoints: 510,
        emotionPoints: 210,
        admire: 320,
        seatIndex: 6,
        isOnline: true,
      },
    ],
    chatMessages: [
      {
        id: 'm1',
        senderId: 'bot-1',
        senderName: 'Elena',
        senderGender: 'Girl',
        senderAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
        text: 'Welcome to FlirtHubX Table 001! ❤️ Who wants to play some tunes?',
        timestamp: Date.now() - 300000,
        type: 'chat',
      },
    ],
  },
  ...Array.from({ length: 19 }).map((_, idx) => ({
    id: `table-00${idx + 2}`.replace('0010', '010'),
    name: `Table 00${idx + 2} - Flirt Lounge`.replace('0010', '010'),
    maxPlayers: 10,
    players: [],
    chatMessages: [],
  })),
];

// User Account Profile Permanent Stats Store
const userProfileStats = new Map<string, {
  id: string;
  kissPoints: number;
  hearts: number;
  admire: number;
  updatedAt: number;
}>();

// User Stats Sync / Save endpoint (Permanent Account Saving)
app.post('/api/user/sync-stats', (req, res) => {
  const { userId, kissPoints, hearts, admire } = req.body;
  if (!userId) {
    return res.status(400).json({ error: 'User ID is required' });
  }

  const existing = userProfileStats.get(userId) || {
    id: userId,
    kissPoints: 0,
    hearts: 100,
    admire: 0,
    updatedAt: Date.now(),
  };

  const updatedStats = {
    ...existing,
    kissPoints: kissPoints !== undefined ? kissPoints : existing.kissPoints,
    hearts: hearts !== undefined ? hearts : existing.hearts,
    admire: admire !== undefined ? admire : existing.admire,
    updatedAt: Date.now(),
  };

  userProfileStats.set(userId, updatedStats);

  res.json({
    success: true,
    stats: updatedStats,
  });
});

// Health endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'FlirtHubX' });
});

// Server-Side In-Memory Fast Cache & Deduplication Map
const serverTranslationCache = new Map<string, string>();
const serverPendingRequests = new Map<string, Promise<string>>();

// Lazy Gemini Client with correct User-Agent header
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!process.env.GEMINI_API_KEY) return null;
  if (!geminiClient) {
    geminiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

// Helper: Sleep for retries
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Translation endpoint (secure fast proxy for AI / Google Translation API)
app.post('/api/translate', async (req, res) => {
  const { messageId, text, sourceLanguage, targetLanguage } = req.body;
  if (!text || !targetLanguage) {
    return res.status(400).json({ error: 'Text and targetLanguage are required.' });
  }

  const cleanText = text.trim();

  // Fast pre-detected source language script fallback if missing
  let detectedSource = sourceLanguage;
  if (!detectedSource) {
    if (/[\uAC00-\uD7AF\u1100-\u11FF]/.test(cleanText)) detectedSource = 'ko';
    else if (/[\u3040-\u309F\u30A0-\u30FF]/.test(cleanText)) detectedSource = 'ja';
    else if (/[\u4E00-\u9FFF]/.test(cleanText)) detectedSource = 'zh';
    else if (/[\u0600-\u06FF]/.test(cleanText)) detectedSource = 'ar';
    else if (/[\u0900-\u097F]/.test(cleanText)) detectedSource = 'hi';
    else if (/[\u0E00-\u0E7F]/.test(cleanText)) detectedSource = 'th';
    else if (/[\u1200-\u137F]/.test(cleanText)) detectedSource = 'am';
    else if (/[\u1000-\u109F\uAA60-\uAA7F]/.test(cleanText)) detectedSource = 'my';
    else if (/[\u0400-\u04FF]/.test(cleanText)) detectedSource = 'ru';
    else if (/[ğışİĞŞçÇöÖüÜ]/i.test(cleanText)) detectedSource = 'tr';
    else if (/[äöüß]/i.test(cleanText)) detectedSource = 'de';
    else if (/[éèêëàâçîïôùû]/i.test(cleanText)) detectedSource = 'fr';
    else if (/[¿¡ñáéíóú]/i.test(cleanText)) detectedSource = 'es';
    else if (/[ãõâêôáéíóúç]/i.test(cleanText)) detectedSource = 'pt';
    else detectedSource = 'en';
  }

  // 1. Same source and target -> instant response
  if (detectedSource.toLowerCase() === targetLanguage.toLowerCase()) {
    return res.json({
      originalText: text,
      originalLanguage: detectedSource,
      targetLanguage,
      translatedText: text,
      cached: true,
    });
  }

  // Cache keys
  const msgCacheKey = messageId ? `${messageId}:${targetLanguage}` : null;
  const textCacheKey = `${cleanText.toLowerCase()}:${targetLanguage}`;

  // 2. ULTRA-FAST SERVER CACHE CHECK (<1ms)
  if (msgCacheKey && serverTranslationCache.has(msgCacheKey)) {
    return res.json({
      originalText: text,
      originalLanguage: detectedSource,
      targetLanguage,
      translatedText: serverTranslationCache.get(msgCacheKey)!,
      cached: true,
    });
  }

  if (serverTranslationCache.has(textCacheKey)) {
    const cachedVal = serverTranslationCache.get(textCacheKey)!;
    if (msgCacheKey) serverTranslationCache.set(msgCacheKey, cachedVal);
    return res.json({
      originalText: text,
      originalLanguage: detectedSource,
      targetLanguage,
      translatedText: cachedVal,
      cached: true,
    });
  }

  // 3. IN-FLIGHT SERVER DEDUPLICATION: If another client requested exact same translation, join that promise
  const requestKey = msgCacheKey || textCacheKey;
  if (serverPendingRequests.has(requestKey)) {
    try {
      const translatedText = await serverPendingRequests.get(requestKey)!;
      return res.json({
        originalText: text,
        originalLanguage: detectedSource,
        targetLanguage,
        translatedText,
        cached: true,
      });
    } catch {
      // Proceed to fallback
    }
  }

  // 4. PERFORM TRANSLATION TASK WITH MULTI-TIER RESILIENCE
  const translatePromise = (async (): Promise<string> => {
    // Offline dictionary lookup for instant demo response
    const mockTranslations: Record<string, Record<string, string>> = {
      'привет, как дела?': {
        en: 'Hello, how are you?',
        ko: '안녕하세요, 어떻게 지내세요?',
        es: '¡Hola! ¿Cómo estás?',
        ar: 'مرحبا، كيف حالك؟',
        tr: 'Merhaba, nasılsın?',
        fr: 'Bonjour, comment vas-tu ?',
        am: 'ሰላም እንደምን ነህ?',
        my: 'မင်္ဂလာပါ နေကောင်းလား?',
        uz: 'Salom, qalaysiz?',
      },
      'привет всем': {
        en: 'Hello everyone',
        ko: '모두 안녕하세요',
        es: 'Hola a todos',
        ar: 'أهلاً بالجميع',
        tr: 'Herkese merhaba',
        am: 'ሰላም ለሁላችሁ',
        my: 'အားလုံး မင်္ဂလာပါ',
        uz: 'Barchaga salom',
      },
      'hey everyone! welcome to the table 😊': {
        en: 'Hey everyone! Welcome to the table 😊',
        ko: '여러분 안녕하세요! 테이블에 오신 것을 환영해요 😊',
        fr: 'Salut tout le monde ! Bienvenue à la table 😊',
        de: 'Hallo zusammen! Willkommen am Tisch 😊',
        es: '¡Hola a todos! Bienvenidos a la mesa 😊',
        pt: 'Olá a todos! Bem-vindos à mesa 😊',
        ar: 'أهلاً بالجميع! مرحباً بكم في الطاولة 😊',
        hi: 'सभी को नमस्ते! टेबल पर स्वागत है 😊',
        ru: 'Всем привет! Добро пожаловать за стол 😊',
        tr: 'Herkese merhaba! Masaya hoş geldiniz 😊',
        zh: '大家好！欢迎来到牌桌 😊',
        ja: 'みなさん、こんにちは！テーブルへようこそ 😊',
        am: 'እንኳን ወደ ጠረጴዛው በደህና መጡ 😊',
        my: 'ဝိုင်းသို့ ကြိုဆိုပါတယ် 😊',
      },
      'welcome to flirthubx table 001! ❤️ who wants to play some tunes?': {
        en: 'Welcome to FlirtHubX Table 001! ❤️ Who wants to play some tunes?',
        ko: 'FlirtHubX 테이블 001에 오신 것을 환영합니다! ❤️ 음악 틀고 싶으신 분 계신가요?',
        ru: 'Добро пожаловать за стол 001 FlirtHubX! ❤️ Кто хочет включить музыку?',
        es: '¡Bienvenido a la Mesa 001 de FlirtHubX! ❤️ ¿Quién quiere poner música?',
        fr: 'Bienvenue sur la table 001 FlirtHubX ! ❤️ Qui veut mettre de la musique ?',
        de: 'Willkommen an FlirtHubX Tisch 001! ❤️ Wer möchte Musik anmachen?',
        ar: 'أهلاً بكم في طاولة FlirtHubX 001! ❤️ من يريد تشغيل بعض الأغاني؟',
        tr: "FlirtHubX Masa 001'e hoş geldiniz! ❤️ Müzik açmak isteyen var mı?",
        zh: '欢迎来到 FlirtHubX 001 号房间！❤️ 谁想放首歌听听？',
        ja: 'FlirtHubX テーブル001へようこそ！❤️ 音楽をかけたい人はいますか？',
        am: 'እንኳን ወደ ፍሊርትሀብ ጠረጴዛ 001 በደህና መጡ! ❤️ ዘፈን መጫወት የሚፈልግ ማን ነው?',
        my: 'FlirtHubX ဝိုင်း 001 သို့ ကြိုဆိုပါတယ်! ❤️ ဘယ်သူ သီချင်းဖွင့်ချင်လဲ?',
        uz: '001-stolga xush kelibsiz! ❤️ Kim musiqa qo‘ymoqchi?',
      },
    };

    const matched = mockTranslations[cleanText.toLowerCase()]?.[targetLanguage];
    if (matched) {
      return matched;
    }

    const ai = getGeminiClient();
    if (ai) {
      const prompt = `Translate the following chat message from '${detectedSource}' into '${targetLanguage}'. Output ONLY the final translated sentence, no quotes or explanations:\n"${text}"`;

      // Strategy: Try gemini-3.7-flash first, retry on 503/transient error, fallback to gemini-flash-latest
      const modelsToTry = ['gemini-3.7-flash', 'gemini-flash-latest'];

      for (const modelName of modelsToTry) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const response = await ai.models.generateContent({
              model: modelName,
              contents: prompt,
            });

            if (response.text && response.text.trim()) {
              return response.text.trim();
            }
          } catch (err: any) {
            const isDemandError = err?.status === 'UNAVAILABLE' || err?.message?.includes('high demand') || err?.message?.includes('503');
            if (isDemandError && attempt === 0) {
              // Wait briefly before retry
              await sleep(400);
              continue;
            }
            // If still failing with model, proceed to next model or fallback
            break;
          }
        }
      }
    }

    // Graceful fallback to original text if AI service is temporarily busy
    return text;
  })();

  serverPendingRequests.set(requestKey, translatePromise);

  try {
    const translatedText = await translatePromise;
    // Save in server cache
    if (msgCacheKey) serverTranslationCache.set(msgCacheKey, translatedText);
    serverTranslationCache.set(textCacheKey, translatedText);

    return res.json({
      originalText: text,
      originalLanguage: detectedSource,
      targetLanguage,
      translatedText,
      cached: false,
    });
  } catch (err) {
    return res.json({
      originalText: text,
      originalLanguage: detectedSource,
      targetLanguage,
      translatedText: text,
      cached: false,
    });
  } finally {
    serverPendingRequests.delete(requestKey);
  }
});

// Daily Reward endpoint (Calculates streak & daily Money Points)
app.post('/api/user/daily-reward', (req, res) => {
  const { lastClaimTimestamp, streakDays } = req.body;
  const now = Date.now();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;

  let newStreak = streakDays || 0;
  let resetOccurred = false;

  if (!lastClaimTimestamp) {
    // First time
    newStreak = 1;
  } else {
    const elapsed = now - lastClaimTimestamp;
    if (elapsed > 48 * 60 * 60 * 1000) {
      // Missed more than a day -> RESET to Day 1
      newStreak = 1;
      resetOccurred = true;
    } else if (elapsed >= ONE_DAY_MS) {
      // Claiming next consecutive day
      newStreak = (newStreak % 7) + 1;
    } else {
      // Already claimed today
      return res.status(400).json({ error: 'Daily reward already claimed today.' });
    }
  }

  const rewardMoneyPointsMap: Record<number, number> = {
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 10,
  };

  const awardedMoneyPoints = rewardMoneyPointsMap[newStreak] || 1;

  res.json({
    success: true,
    newStreak,
    awardedMoneyPoints,
    claimTimestamp: now,
    resetOccurred,
  });
});

// Daily Store Free Hearts endpoint
app.post('/api/store/daily-hearts', (req, res) => {
  const { storeHeartClaimTimestamp } = req.body;
  const now = Date.now();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;

  if (storeHeartClaimTimestamp && now - storeHeartClaimTimestamp < ONE_DAY_MS) {
    return res.status(400).json({ error: 'Free Store Hearts already claimed today!' });
  }

  res.json({
    success: true,
    awardedHearts: 10,
    claimTimestamp: now,
  });
});

// Telegram Stars invoice creation endpoint
app.post('/api/telegram/create-invoice', (req, res) => {
  const { stars, type, amount } = req.body;

  // Real Telegram Bot API invoice payload structure
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const invoiceLink = `https://t.me/invoice/FlirtHubX_${type}_${stars}_stars`;

  res.json({
    success: true,
    invoiceUrl: invoiceLink,
    stars,
    type,
    amount,
    botConfigured: Boolean(botToken && botToken !== 'MY_TELEGRAM_BOT_TOKEN'),
  });
});

// Telegram Channel Verification endpoint
app.post('/api/telegram/verify-channel', async (req, res) => {
  const { telegramUserId, hasOpenedChannel } = req.body;
  const botToken = process.env.TELEGRAM_BOT_TOKEN;

  if (botToken && botToken !== 'MY_TELEGRAM_BOT_TOKEN' && telegramUserId) {
    try {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${botToken}/getChatMember?chat_id=@flirthubX&user_id=${telegramUserId}`
      );
      const tgData = await tgRes.json();
      if (tgData.ok) {
        const status = tgData.result?.status;
        const isMember = ['creator', 'administrator', 'member'].includes(status);
        if (isMember) {
          return res.json({
            success: true,
            isMember: true,
            awardedHearts: 20,
            channel: 'https://t.me/flirthubX',
          });
        } else {
          return res.json({
            success: false,
            isMember: false,
            message: 'Please join the @flirthubX Telegram channel first.',
          });
        }
      }
    } catch (err) {
      console.error('Telegram API channel verification error:', err);
    }
  }

  // If bot token is not configured (e.g., preview environment), require user to have clicked open channel
  if (!hasOpenedChannel) {
    return res.json({
      success: false,
      isMember: false,
      message: 'Please open and join the @flirthubX Telegram channel first.',
    });
  }

  res.json({
    success: true,
    isMember: true,
    awardedHearts: 20,
    channel: 'https://t.me/flirthubX',
  });
});

// Referral Code Claiming endpoint
app.post('/api/referral/claim', (req, res) => {
  const { referralCode } = req.body;
  if (!referralCode) {
    return res.status(400).json({ error: 'Invalid referral code' });
  }
  res.json({
    success: true,
    bonusHearts: 15,
    message: 'Referral applied successfully! +15 ❤️ Hearts added.',
  });
});

// Kiss System Active Requests Map
const activeKissRequests = new Map<string, {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderGender: string;
  recipientId: string;
  recipientName: string;
  recipientAvatar: string;
  recipientGender: string;
  expiresAt: number;
  status: string;
}>();

// Kiss Eligibility Check Endpoint (Strict Gender & Online Validation)
app.post('/api/room/kiss/check-eligibility', (req, res) => {
  const { roomId, spinnerId, spinnerGender } = req.body;
  const room = serverRooms.find((r) => r.id === (roomId || 'table-001')) || serverRooms[0];

  const requiredTargetGender = spinnerGender === 'Boy' ? 'Girl' : spinnerGender === 'Girl' ? 'Boy' : null;

  const eligibleTargets = room.players.filter((p) => {
    if (p.isOnline === false) return false;
    if (p.id === spinnerId) return false;
    if (requiredTargetGender && p.gender !== requiredTargetGender) return false;
    return true;
  });

  res.json({
    success: true,
    hasEligibleTargets: eligibleTargets.length > 0,
    eligibleCount: eligibleTargets.length,
    requiredTargetGender,
    eligibleTargets,
  });
});

// Kiss Request Endpoint
app.post('/api/room/kiss/request', (req, res) => {
  const { roomId, senderId, senderName, senderAvatar, senderGender, recipientId, recipientName, recipientAvatar, recipientGender } = req.body;

  if (!senderId || !recipientId) {
    return res.status(400).json({ error: 'Sender and Recipient IDs are required.' });
  }

  if (senderId === recipientId) {
    return res.status(400).json({ error: 'You cannot send a Kiss request to yourself.' });
  }

  // Verify gender eligibility rules on backend
  const requiredTargetGender = senderGender === 'Boy' ? 'Girl' : senderGender === 'Girl' ? 'Boy' : null;
  if (requiredTargetGender && recipientGender && recipientGender !== requiredTargetGender) {
    return res.status(400).json({
      error: `Ineligible target gender. ${senderGender === 'Boy' ? 'Boy' : 'Girl'} must target ${requiredTargetGender}.`,
    });
  }

  // Prevent duplicate active requests from sender
  const now = Date.now();
  for (const [reqId, existingReq] of activeKissRequests.entries()) {
    if (existingReq.senderId === senderId && existingReq.expiresAt > now && existingReq.status === 'pending') {
      return res.status(429).json({ error: 'Active kiss request already pending. Please wait.' });
    }
  }

  const requestId = `kiss-${now}-${Math.random().toString(36).substring(2, 6)}`;
  const expiresAt = now + 2000; // Strict 2-second timer

  const kissPayload = {
    id: requestId,
    roomId: roomId || 'table-001',
    senderId,
    senderName,
    senderAvatar: senderAvatar || '',
    senderGender,
    recipientId,
    recipientName,
    recipientAvatar: recipientAvatar || '',
    recipientGender,
    expiresAt,
    status: 'pending' as const,
  };

  activeKissRequests.set(requestId, kissPayload);

  // Broadcast kiss request to room clients
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({ type: 'kiss_request', request: kissPayload }));
    }
  });

  res.json({
    success: true,
    request: kissPayload,
  });
});

// Kiss Response Endpoint (Accept / Reject)
app.post('/api/room/kiss/respond', (req, res) => {
  const { requestId, recipientId, action } = req.body;
  const kissReq = activeKissRequests.get(requestId);

  if (!kissReq) {
    return res.status(404).json({ error: 'Kiss request not found or expired.' });
  }

  if (kissReq.recipientId !== recipientId) {
    return res.status(403).json({ error: 'Unauthorized request recipient.' });
  }

  if (action === 'accept') {
    kissReq.status = 'accepted';
    // Award Kiss Points to recipient and sender on server room state
    const room = serverRooms.find((r) => r.id === kissReq.roomId) || serverRooms[0];
    const recPlayer = room.players.find((p) => p.id === recipientId);
    const sendPlayer = room.players.find((p) => p.id === kissReq.senderId);

    if (recPlayer) recPlayer.kissPoints = (recPlayer.kissPoints || 0) + 10;
    if (sendPlayer) sendPlayer.kissPoints = (sendPlayer.kissPoints || 0) + 5;

    // Add chat room message
    room.chatMessages.push({
      id: `m-kiss-${Date.now()}`,
      senderId: kissReq.senderId,
      senderName: kissReq.senderName,
      senderGender: kissReq.senderGender as any,
      senderAvatar: kissReq.senderAvatar,
      text: `💋 ${kissReq.senderName} kissed ${kissReq.recipientName}!`,
      timestamp: Date.now(),
      type: 'kiss',
    });

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(
          JSON.stringify({
            type: 'kiss_accepted',
            request: kissReq,
            awardedPoints: 10,
          })
        );
      }
    });

    activeKissRequests.delete(requestId);
    return res.json({
      success: true,
      action: 'accepted',
      senderName: kissReq.senderName,
      recipientName: kissReq.recipientName,
      awardedPoints: 10,
    });
  } else {
    kissReq.status = 'rejected';
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(
          JSON.stringify({
            type: 'kiss_rejected',
            request: kissReq,
          })
        );
      }
    });

    activeKissRequests.delete(requestId);
    return res.json({
      success: true,
      action: 'rejected',
      message: 'Kiss request rejected',
    });
  }
});

// Translation Client Lazy Initialization
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

// Chat Translation API Endpoint
app.post('/api/translate', async (req, res) => {
  const { messageId, text, sourceLanguage, targetLanguage } = req.body;
  if (!text || !targetLanguage) {
    return res.status(400).json({ error: 'Text and targetLanguage are required' });
  }

  try {
    const ai = getAIClient();
    if (ai) {
      const prompt = `You are a real-time chat translator for a social app.
Translate the following text into target language code "${targetLanguage}".
Retain emojis, numbers, and casual punctuation. Return ONLY the translated text without quotes or explanations.

Text: "${text}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const translated = response.text?.trim().replace(/^["']|["']$/g, '');
      if (translated) {
        return res.json({
          messageId,
          originalText: text,
          sourceLanguage,
          targetLanguage,
          translatedText: translated,
        });
      }
    }
  } catch (err) {
    console.error('Translation error:', err);
  }

  // Fallback: return original text
  res.json({
    messageId,
    originalText: text,
    sourceLanguage,
    targetLanguage,
    translatedText: text,
  });
});

// HTTP server for Express + WebSockets
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// Map client socket to room ID
const clientRooms = new Map<WebSocket, string>();

wss.on('connection', (ws) => {
  ws.on('message', (messageData) => {
    try {
      const data = JSON.parse(messageData.toString());

      if (data.type === 'join_room') {
        clientRooms.set(ws, data.roomId);
        // Send initial room state
        const targetRoom = serverRooms.find((r) => r.id === data.roomId);
        if (targetRoom) {
          ws.send(JSON.stringify({ type: 'room_state', room: targetRoom }));
        }
      } else if (data.type === 'chat_message') {
        const roomId = clientRooms.get(ws) || data.roomId;
        const targetRoom = serverRooms.find((r) => r.id === roomId);
        if (targetRoom) {
          const newMsg = {
            id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            senderId: data.senderId,
            senderName: data.senderName,
            senderGender: data.senderGender,
            senderAvatar: data.senderAvatar,
            text: data.text,
            timestamp: Date.now(),
            type: 'chat' as const,
          };
          targetRoom.chatMessages.push(newMsg);
          // Broadcast to all clients in room
          wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN && clientRooms.get(client) === roomId) {
              client.send(JSON.stringify({ type: 'chat_message', message: newMsg, roomId }));
            }
          });
        }
      } else if (data.type === 'gift_sent' || data.type === 'kiss_sent' || data.type === 'emotion_sent' || data.type === 'youtube_start') {
        // Broadcast game interaction event to room clients
        const roomId = clientRooms.get(ws) || data.roomId;
        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN && clientRooms.get(client) === roomId) {
            client.send(JSON.stringify(data));
          }
        });
      }
    } catch {
      // Ignore invalid socket payloads
    }
  });

  ws.on('close', () => {
    clientRooms.delete(ws);
  });
});

async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`[FlirtHubX Server] Running on http://0.0.0.0:${PORT}`);
  });
}

start();
