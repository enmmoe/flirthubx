import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  RotateCcw,
  Sparkles,
  Check,
  Smile,
  Heart,
  ThumbsUp,
  Flame,
  Utensils,
  Clock,
  Star,
} from 'lucide-react';
import { soundFX } from '../utils/audio';
import { triggerHaptic } from '../utils/telegram';

export const DEFAULT_6_REACTIONS = ['❤️', '😂', '😮', '😢', '🔥', '👍'];

const STORAGE_CUSTOM_KEY = 'flirthub_custom_reactions_v1';
const STORAGE_RECENT_KEY = 'flirthub_recent_reactions_v1';

export function getStoredQuickReactions(): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_CUSTOM_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length === 6) {
        return parsed;
      }
    }
  } catch {
    // fallback
  }
  return DEFAULT_6_REACTIONS;
}

export function saveStoredQuickReactions(reactions: string[]): void {
  try {
    localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(reactions.slice(0, 6)));
  } catch {
    // ignore
  }
}

export function getStoredRecentEmojis(): string[] {
  try {
    const saved = localStorage.getItem(STORAGE_RECENT_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(0, 24);
      }
    }
  } catch {
    // fallback
  }
  return ['🔥', '✨', '💯', '👏', '😍', '🥳', '👀', '💀', '🙏', '🎉', '🤯', '🥰', '🚀', '💋', '🤩', '🥺', '😎', '💃'];
}

export function saveStoredRecentEmoji(emoji: string): void {
  try {
    const current = getStoredRecentEmojis();
    const next = [emoji, ...current.filter((e) => e !== emoji)].slice(0, 24);
    localStorage.setItem(STORAGE_RECENT_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export interface EmojiItem {
  char: string;
  name: string;
  category: string;
  keywords: string[];
}

export const EMOJI_DATABASE: EmojiItem[] = [
  // Smileys & Emotion
  { char: '😀', name: 'Grinning', category: 'smileys', keywords: ['smile', 'happy', 'face'] },
  { char: '😃', name: 'Big Eyes Smile', category: 'smileys', keywords: ['happy', 'joy'] },
  { char: '😄', name: 'Smiling Eyes', category: 'smileys', keywords: ['laugh', 'happy'] },
  { char: '😁', name: 'Beaming Smile', category: 'smileys', keywords: ['grin', 'teeth'] },
  { char: '😆', name: 'Squinting Laugh', category: 'smileys', keywords: ['haha', 'lol'] },
  { char: '😅', name: 'Sweat Smile', category: 'smileys', keywords: ['relief', 'whew', 'sweat'] },
  { char: '😂', name: 'Joy / Tears of Joy', category: 'smileys', keywords: ['crying laugh', 'funny', 'haha'] },
  { char: '🤣', name: 'ROFL', category: 'smileys', keywords: ['rolling', 'floor', 'laughing'] },
  { char: '🥲', name: 'Smiling with Tear', category: 'smileys', keywords: ['proud', 'touched'] },
  { char: '☺️', name: 'Smiling Face', category: 'smileys', keywords: ['blush', 'warm'] },
  { char: '😊', name: 'Blushing Smile', category: 'smileys', keywords: ['sweet', 'kind'] },
  { char: '😇', name: 'Innocent Angel', category: 'smileys', keywords: ['halo', 'good'] },
  { char: '🙂', name: 'Slight Smile', category: 'smileys', keywords: ['okay', 'sure'] },
  { char: '🙃', name: 'Upside Down', category: 'smileys', keywords: ['silly', 'sarcastic'] },
  { char: '😉', name: 'Winking', category: 'smileys', keywords: ['flirt', 'joke'] },
  { char: '😌', name: 'Relieved', category: 'smileys', keywords: ['zen', 'calm'] },
  { char: '😍', name: 'Heart Eyes', category: 'smileys', keywords: ['love', 'crush', 'gorgeous'] },
  { char: '🥰', name: 'Hearts Smile', category: 'smileys', keywords: ['adore', 'sweet', 'love'] },
  { char: '😘', name: 'Kiss', category: 'smileys', keywords: ['kiss', 'flirt', 'love'] },
  { char: '😗', name: 'Whistle Kiss', category: 'smileys', keywords: ['duck', 'kiss'] },
  { char: '😙', name: 'Smiling Kiss', category: 'smileys', keywords: ['cute'] },
  { char: '😚', name: 'Closed Eyes Kiss', category: 'smileys', keywords: ['kiss'] },
  { char: '😋', name: 'Yum Delicious', category: 'smileys', keywords: ['tasty', 'silly', 'tongue'] },
  { char: '😛', name: 'Tongue Out', category: 'smileys', keywords: ['silly', 'playful'] },
  { char: '😜', name: 'Winking Tongue', category: 'smileys', keywords: ['crazy', 'party'] },
  { char: '🤪', name: 'Zany Face', category: 'smileys', keywords: ['wild', 'crazy', 'goofy'] },
  { char: '😝', name: 'Squinting Tongue', category: 'smileys', keywords: ['lol', 'goof'] },
  { char: '🤑', name: 'Money Mouth', category: 'smileys', keywords: ['rich', 'dollar', 'cash'] },
  { char: '🤗', name: 'Hugging', category: 'smileys', keywords: ['hug', 'warm', 'welcome'] },
  { char: '🤭', name: 'Giggle / Hand on Mouth', category: 'smileys', keywords: ['oops', 'secret'] },
  { char: '🤫', name: 'Shushing', category: 'smileys', keywords: ['quiet', 'secret', 'shh'] },
  { char: '🤔', name: 'Thinking', category: 'smileys', keywords: ['wonder', 'hmmm', 'ponder'] },
  { char: '🤐', name: 'Zipper Mouth', category: 'smileys', keywords: ['mute', 'sealed'] },
  { char: '🤨', name: 'Raised Eyebrow', category: 'smileys', keywords: ['skeptical', 'doubt'] },
  { char: '😐', name: 'Neutral Face', category: 'smileys', keywords: ['straight', 'okay'] },
  { char: '😑', name: 'Expressionless', category: 'smileys', keywords: ['blank', 'meh'] },
  { char: '😶', name: 'No Mouth', category: 'smileys', keywords: ['speechless'] },
  { char: '😏', name: 'Smirking', category: 'smileys', keywords: ['flirt', 'sly', 'cheeky'] },
  { char: '😒', name: 'Unamused', category: 'smileys', keywords: ['bored', 'annoyed'] },
  { char: '🙄', name: 'Eye Roll', category: 'smileys', keywords: ['whatever', 'duh'] },
  { char: '😬', name: 'Grimacing', category: 'smileys', keywords: ['awkward', 'yikes'] },
  { char: '🤥', name: 'Lying Nose', category: 'smileys', keywords: ['pinocchio', 'fake'] },
  { char: '😌', name: 'Peaceful', category: 'smileys', keywords: ['zen', 'relax'] },
  { char: '😔', name: 'Pensive', category: 'smileys', keywords: ['sad', 'down'] },
  { char: '😪', name: 'Sleepy Tear', category: 'smileys', keywords: ['tired'] },
  { char: '🤤', name: 'Drooling', category: 'smileys', keywords: ['hungry', 'craving'] },
  { char: '😴', name: 'Sleeping', category: 'smileys', keywords: ['zzz', 'bed', 'night'] },
  { char: '😷', name: 'Mask', category: 'smileys', keywords: ['sick', 'doctor'] },
  { char: '🤒', name: 'Thermometer', category: 'smileys', keywords: ['fever', 'sick'] },
  { char: '🤕', name: 'Bandage', category: 'smileys', keywords: ['hurt', 'injured'] },
  { char: '🤢', name: 'Nauseated', category: 'smileys', keywords: ['gross', 'sick'] },
  { char: '🤮', name: 'Vomiting', category: 'smileys', keywords: ['puke', 'disgust'] },
  { char: '🤧', name: 'Sneezing', category: 'smileys', keywords: ['achoo', 'cold'] },
  { char: '🥵', name: 'Hot Face', category: 'smileys', keywords: ['spicy', 'sweat', 'summer'] },
  { char: '🥶', name: 'Cold Face', category: 'smileys', keywords: ['ice', 'freezing', 'winter'] },
  { char: '🥴', name: 'Woozy', category: 'smileys', keywords: ['drunk', 'dizzy', 'tipsy'] },
  { char: '😵', name: 'Dizzy Face', category: 'smileys', keywords: ['knockout', 'faint'] },
  { char: '🤯', name: 'Exploding Head', category: 'smileys', keywords: ['mind blown', 'shock', 'insane'] },
  { char: '🤠', name: 'Cowboy', category: 'smileys', keywords: ['hat', 'yeehaw'] },
  { char: '🥳', name: 'Partying Face', category: 'smileys', keywords: ['celebrate', 'birthday', 'party'] },
  { char: '😎', name: 'Sunglasses', category: 'smileys', keywords: ['cool', 'boss', 'chill'] },
  { char: '🤓', name: 'Nerd', category: 'smileys', keywords: ['geek', 'smart'] },
  { char: '🧐', name: 'Monocle', category: 'smileys', keywords: ['inspect', 'curious'] },
  { char: '😕', name: 'Confused', category: 'smileys', keywords: ['lost', 'huh'] },
  { char: '😟', name: 'Worried', category: 'smileys', keywords: ['nervous'] },
  { char: '🙁', name: 'Slight Frown', category: 'smileys', keywords: ['unhappy'] },
  { char: '😮', name: 'Open Mouth', category: 'smileys', keywords: ['wow', 'surprised', 'gasp'] },
  { char: '😯', name: 'Hushed', category: 'smileys', keywords: ['surprise'] },
  { char: '😲', name: 'Astonished', category: 'smileys', keywords: ['shocked', 'omg'] },
  { char: '😳', name: 'Flushed Eyes', category: 'smileys', keywords: ['blush', 'embarrassed', 'wide'] },
  { char: '🥺', name: 'Pleading Eyes', category: 'smileys', keywords: ['puppy', 'please', 'cute'] },
  { char: '😦', name: 'Frowning Mouth', category: 'smileys', keywords: ['scared'] },
  { char: '😧', name: 'Anguished', category: 'smileys', keywords: ['shock'] },
  { char: '😨', name: 'Fearful', category: 'smileys', keywords: ['scared', 'afraid'] },
  { char: '😰', name: 'Anxious Sweat', category: 'smileys', keywords: ['worried', 'nervous'] },
  { char: '😥', name: 'Sad Relieved', category: 'smileys', keywords: ['whew'] },
  { char: '😢', name: 'Crying', category: 'smileys', keywords: ['sad', 'tear', 'upset'] },
  { char: '😭', name: 'Loudly Crying', category: 'smileys', keywords: ['sob', 'tears', 'crying'] },
  { char: '😱', name: 'Screaming in Fear', category: 'smileys', keywords: ['omg', 'ghost', 'shock'] },
  { char: '😖', name: 'Confounded', category: 'smileys', keywords: ['frustrated'] },
  { char: '😣', name: 'Persevering', category: 'smileys', keywords: ['struggling'] },
  { char: '😞', name: 'Disappointed', category: 'smileys', keywords: ['sad', 'down'] },
  { char: '😓', name: 'Downcast Sweat', category: 'smileys', keywords: ['sigh', 'tired'] },
  { char: '😩', name: 'Weary Face', category: 'smileys', keywords: ['tired', 'frustrated'] },
  { char: '😫', name: 'Tired Face', category: 'smileys', keywords: ['exhausted'] },
  { char: '🥱', name: 'Yawning', category: 'smileys', keywords: ['bored', 'sleepy'] },
  { char: '😤', name: 'Triumph Steam', category: 'smileys', keywords: ['proud', 'angry', 'huff'] },
  { char: '😡', name: 'Pouting Angry', category: 'smileys', keywords: ['mad', 'rage', 'furious'] },
  { char: '😠', name: 'Angry', category: 'smileys', keywords: ['mad', 'annoyed'] },
  { char: '🤬', name: 'Cursing Symbols', category: 'smileys', keywords: ['swear', 'rage', 'furious'] },
  { char: '😈', name: 'Smiling Devil', category: 'smileys', keywords: ['naughty', 'flirt', 'evil'] },
  { char: '👿', name: 'Angry Devil', category: 'smileys', keywords: ['evil', 'demon'] },
  { char: '💀', name: 'Skull / Dead', category: 'smileys', keywords: ['dead', 'skeleton', 'dying'] },
  { char: '☠️', name: 'Skull Crossbones', category: 'smileys', keywords: ['danger', 'pirate'] },
  { char: '💩', name: 'Poop', category: 'smileys', keywords: ['poo', 'funny'] },
  { char: '🤡', name: 'Clown', category: 'smileys', keywords: ['circus', 'fool', 'joke'] },
  { char: '👻', name: 'Ghost', category: 'smileys', keywords: ['spooky', 'halloween', 'boo'] },
  { char: '👽', name: 'Alien', category: 'smileys', keywords: ['ufo', 'space'] },
  { char: '👾', name: 'Alien Monster', category: 'smileys', keywords: ['retro', 'game', 'arcade'] },
  { char: '🤖', name: 'Robot', category: 'smileys', keywords: ['bot', 'ai', 'cyber'] },

  // Hearts & Love
  { char: '❤️', name: 'Red Heart', category: 'hearts', keywords: ['love', 'like', 'passion'] },
  { char: '🧡', name: 'Orange Heart', category: 'hearts', keywords: ['friendship', 'warm'] },
  { char: '💛', name: 'Yellow Heart', category: 'hearts', keywords: ['gold', 'happy', 'friend'] },
  { char: '💚', name: 'Green Heart', category: 'hearts', keywords: ['nature', 'jealous', 'organic'] },
  { char: '💙', name: 'Blue Heart', category: 'hearts', keywords: ['trust', 'cool', 'bro'] },
  { char: '💜', name: 'Purple Heart', category: 'hearts', keywords: ['royal', 'bts', 'glam'] },
  { char: '🖤', name: 'Black Heart', category: 'hearts', keywords: ['dark', 'goth', 'mystery'] },
  { char: '🤍', name: 'White Heart', category: 'hearts', keywords: ['pure', 'peace', 'angel'] },
  { char: '🤎', name: 'Brown Heart', category: 'hearts', keywords: ['coffee', 'chocolate', 'warmth'] },
  { char: '💔', name: 'Broken Heart', category: 'hearts', keywords: ['sad', 'breakup', 'heartbreak'] },
  { char: '❤️‍🔥', name: 'Heart on Fire', category: 'hearts', keywords: ['passion', 'hot', 'desire'] },
  { char: '❤️‍🩹', name: 'Mending Heart', category: 'hearts', keywords: ['healing', 'recovery', 'better'] },
  { char: '❣️', name: 'Heart Exclamation', category: 'hearts', keywords: ['emphasis', 'love'] },
  { char: '💕', name: 'Two Hearts', category: 'hearts', keywords: ['pink', 'floating', 'cute'] },
  { char: '💞', name: 'Revolving Hearts', category: 'hearts', keywords: ['spark', 'crush'] },
  { char: '💓', name: 'Beating Heart', category: 'hearts', keywords: ['pulse', 'vibe'] },
  { char: '💗', name: 'Growing Heart', category: 'hearts', keywords: ['flutter', 'sweet'] },
  { char: '💖', name: 'Sparkling Heart', category: 'hearts', keywords: ['sparkle', 'magic', 'shine'] },
  { char: '💘', name: 'Cupid Arrow Heart', category: 'hearts', keywords: ['crush', 'fall in love', 'valentine'] },
  { char: '💝', name: 'Ribbon Heart', category: 'hearts', keywords: ['gift', 'present', 'sweet'] },
  { char: '💟', name: 'Heart Decoration', category: 'hearts', keywords: ['purple', 'badge'] },
  { char: '💋', name: 'Kiss Mark / Lips', category: 'hearts', keywords: ['flirt', 'sexy', 'lipstick'] },
  { char: '💌', name: 'Love Letter', category: 'hearts', keywords: ['note', 'mail', 'secret'] },

  // Hands & Gestures
  { char: '👍', name: 'Thumbs Up', category: 'hands', keywords: ['yes', 'agree', 'cool', 'like'] },
  { char: '👎', name: 'Thumbs Down', category: 'hands', keywords: ['no', 'dislike', 'bad'] },
  { char: '👌', name: 'OK Hand', category: 'hands', keywords: ['perfect', 'great', 'fine'] },
  { char: '🤌', name: 'Pinched Fingers', category: 'hands', keywords: ['italian', 'chef kiss', 'what'] },
  { char: '🤏', name: 'Pinching Hand', category: 'hands', keywords: ['little', 'tiny', 'bit'] },
  { char: '✌️', name: 'Victory / Peace', category: 'hands', keywords: ['peace', 'v', 'two'] },
  { char: '🤞', name: 'Fingers Crossed', category: 'hands', keywords: ['luck', 'hope', 'wish'] },
  { char: '🤟', name: 'Love-You Gesture', category: 'hands', keywords: ['ily', 'rock', 'love'] },
  { char: '🤘', name: 'Sign of Horns', category: 'hands', keywords: ['rock', 'metal', 'party'] },
  { char: '🤙', name: 'Call Me Hand', category: 'hands', keywords: ['shaka', 'hang loose', 'phone'] },
  { char: '👈', name: 'Point Left', category: 'hands', keywords: ['that way', 'look'] },
  { char: '👉', name: 'Point Right', category: 'hands', keywords: ['there', 'look'] },
  { char: '👆', name: 'Point Up', category: 'hands', keywords: ['up', 'this'] },
  { char: '👇', name: 'Point Down', category: 'hands', keywords: ['below', 'down'] },
  { char: '☝️', name: 'Index Pointing Up', category: 'hands', keywords: ['one', 'attention'] },
  { char: '✋', name: 'Raised Hand', category: 'hands', keywords: ['stop', 'high five'] },
  { char: '🤚', name: 'Raised Back of Hand', category: 'hands', keywords: ['slap', 'stop'] },
  { char: '🖐️', name: 'Splayed Hand', category: 'hands', keywords: ['five', 'hand'] },
  { char: '🖖', name: 'Vulcan Salute', category: 'hands', keywords: ['spock', 'star trek'] },
  { char: '👋', name: 'Waving Hand', category: 'hands', keywords: ['hello', 'hi', 'bye'] },
  { char: '👏', name: 'Clapping Hands', category: 'hands', keywords: ['bravo', 'applause', 'great'] },
  { char: '🙌', name: 'Raising Hands', category: 'hands', keywords: ['praise', 'celebrate', 'cheers'] },
  { char: '👐', name: 'Open Hands', category: 'hands', keywords: ['hug', 'open'] },
  { char: '🤲', name: 'Palms Up Together', category: 'hands', keywords: ['prayer', 'ask'] },
  { char: '🤝', name: 'Handshake', category: 'hands', keywords: ['deal', 'agree', 'partner', 'respect'] },
  { char: '🙏', name: 'Folded Hands', category: 'hands', keywords: ['please', 'thanks', 'namaste', 'pray'] },
  { char: '💪', name: 'Flexed Biceps', category: 'hands', keywords: ['strong', 'gym', 'power', 'muscle'] },
  { char: '🦾', name: 'Mechanical Arm', category: 'hands', keywords: ['bionic', 'cyborg'] },
  { char: '💅', name: 'Nail Polish', category: 'hands', keywords: ['slay', 'queen', 'glam', 'attitude'] },

  // Party & Cool
  { char: '🔥', name: 'Fire / Flame', category: 'cool', keywords: ['lit', 'hot', 'fire', 'awesome'] },
  { char: '✨', name: 'Sparkles', category: 'cool', keywords: ['magic', 'shine', 'clean', 'special'] },
  { char: '💯', name: 'Hundred Points', category: 'cool', keywords: ['100', 'perfect', 'keep it real'] },
  { char: '💥', name: 'Collision / Boom', category: 'cool', keywords: ['bang', 'impact', 'wow'] },
  { char: '💫', name: 'Dizzy Star', category: 'cool', keywords: ['shooting', 'spark'] },
  { char: '🎉', name: 'Party Popper', category: 'cool', keywords: ['celebrate', 'woohoo', 'tada'] },
  { char: '🎊', name: 'Confetti Ball', category: 'cool', keywords: ['celebration', 'festival'] },
  { char: '🍾', name: 'Champagne Bottle', category: 'cool', keywords: ['toast', 'celebrate', 'drink'] },
  { char: '🥂', name: 'Clinking Glasses', category: 'cool', keywords: ['cheers', 'drink', 'toast'] },
  { char: '🍻', name: 'Beer Mugs', category: 'cool', keywords: ['cheers', 'pub', 'party'] },
  { char: '👑', name: 'Crown', category: 'cool', keywords: ['king', 'queen', 'royalty', 'winner'] },
  { char: '🏆', name: 'Trophy', category: 'cool', keywords: ['champion', 'first', 'gold', 'win'] },
  { char: '🥇', name: '1st Place Medal', category: 'cool', keywords: ['gold', 'winner', 'number one'] },
  { char: '🥈', name: '2nd Place Medal', category: 'cool', keywords: ['silver'] },
  { char: '🥉', name: '3rd Place Medal', category: 'cool', keywords: ['bronze'] },
  { char: '💎', name: 'Diamond Gem', category: 'cool', keywords: ['gem', 'luxury', 'expensive', 'vip'] },
  { char: '🚀', name: 'Rocket', category: 'cool', keywords: ['moon', 'to the moon', 'fast', 'launch'] },
  { char: '🎯', name: 'Bullseye / Target', category: 'cool', keywords: ['goal', 'accurate', 'spot on'] },
  { char: '⚡', name: 'High Voltage', category: 'cool', keywords: ['lightning', 'fast', 'shock', 'power'] },
  { char: '⭐', name: 'Star', category: 'cool', keywords: ['fav', 'rating', 'shine'] },
  { char: '🌟', name: 'Glowing Star', category: 'cool', keywords: ['shining', 'special'] },

  // Food & Fun
  { char: '🍕', name: 'Pizza', category: 'food', keywords: ['slice', 'cheese', 'food'] },
  { char: '🍔', name: 'Burger', category: 'food', keywords: ['fast food', 'dinner'] },
  { char: '🍟', name: 'French Fries', category: 'food', keywords: ['snack', 'crispy'] },
  { char: '🌭', name: 'Hot Dog', category: 'food', keywords: ['sausage'] },
  { char: '🍿', name: 'Popcorn', category: 'food', keywords: ['movie', 'drama', 'cinema'] },
  { char: '🍣', name: 'Sushi', category: 'food', keywords: ['japanese', 'fish', 'rice'] },
  { char: '🍦', name: 'Ice Cream', category: 'food', keywords: ['sweet', 'dessert', 'cold'] },
  { char: '🎂', name: 'Birthday Cake', category: 'food', keywords: ['party', 'sweet', 'candles'] },
  { char: '🍰', name: 'Shortcake', category: 'food', keywords: ['dessert', 'slice'] },
  { char: '🍫', name: 'Chocolate Bar', category: 'food', keywords: ['sweet', 'candy'] },
  { char: '🍭', name: 'Lollipop', category: 'food', keywords: ['candy', 'sweet'] },
  { char: '🍷', name: 'Wine Glass', category: 'food', keywords: ['drink', 'alcohol', 'red'] },
  { char: '🍸', name: 'Cocktail', category: 'food', keywords: ['martini', 'bar', 'party'] },
  { char: '🍹', name: 'Tropical Drink', category: 'food', keywords: ['vacation', 'beach', 'summer'] },
  { char: '☕', name: 'Hot Coffee', category: 'food', keywords: ['morning', 'tea', 'cafe'] },
  { char: '🧋', name: 'Boba Bubble Tea', category: 'food', keywords: ['milk tea', 'sweet'] },

  // Fun & Games
  { char: '🎮', name: 'Video Game', category: 'games', keywords: ['play', 'gamer', 'controller'] },
  { char: '🎲', name: 'Game Die', category: 'games', keywords: ['dice', 'luck', 'chance', 'board game'] },
  { char: '🎰', name: 'Slot Machine', category: 'games', keywords: ['777', 'jackpot', 'casino'] },
  { char: '🎳', name: 'Bowling', category: 'games', keywords: ['strike', 'pins'] },
  { char: '⚽', name: 'Soccer Ball', category: 'games', keywords: ['football', 'sport', 'goal'] },
  { char: '🏀', name: 'Basketball', category: 'games', keywords: ['hoop', 'nba', 'dunk'] },
  { char: '🏈', name: 'American Football', category: 'games', keywords: ['touchdown', 'nfl'] },
  { char: '🎾', name: 'Tennis', category: 'games', keywords: ['racket', 'match'] },
  { char: '🎤', name: 'Microphone', category: 'games', keywords: ['sing', 'karaoke', 'music'] },
  { char: '🎧', name: 'Headphones', category: 'games', keywords: ['music', 'listen', 'audio'] },
  { char: '🎸', name: 'Guitar', category: 'games', keywords: ['rock', 'music', 'band'] },
  { char: '🎹', name: 'Musical Keyboard', category: 'games', keywords: ['piano', 'melody'] },
  { char: '💃', name: 'Woman Dancing', category: 'games', keywords: ['dance', 'party', 'salsa'] },
  { char: '🕺', name: 'Man Dancing', category: 'games', keywords: ['disco', 'party'] },
  { char: '🌹', name: 'Rose', category: 'games', keywords: ['flower', 'romance', 'love'] },
  { char: '🌸', name: 'Cherry Blossom', category: 'games', keywords: ['sakura', 'flower', 'spring'] },
];

const CATEGORIES = [
  { id: 'all', label: 'All', icon: Sparkles },
  { id: 'recent', label: 'Recent', icon: Clock },
  { id: 'smileys', label: 'Smileys', icon: Smile },
  { id: 'hearts', label: 'Love', icon: Heart },
  { id: 'hands', label: 'Gestures', icon: ThumbsUp },
  { id: 'cool', label: 'Popular', icon: Flame },
  { id: 'food', label: 'Food', icon: Utensils },
  { id: 'games', label: 'Fun', icon: Star },
];

interface InstagramEmojiPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectReaction: (emoji: string) => void;
  onQuickReactionsChange?: (reactions: string[]) => void;
}

export const InstagramEmojiPickerModal: React.FC<InstagramEmojiPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectReaction,
  onQuickReactionsChange,
}) => {
  const [quickReactions, setQuickReactions] = useState<string[]>(() => getStoredQuickReactions());
  const [recentEmojis, setRecentEmojis] = useState<string[]>(() => getStoredRecentEmojis());
  const [isCustomizeMode, setIsCustomizeMode] = useState<boolean>(false);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [customToast, setCustomToast] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setQuickReactions(getStoredQuickReactions());
      setRecentEmojis(getStoredRecentEmojis());
      setIsCustomizeMode(false);
      setSelectedSlotIndex(0);
      setSearchQuery('');
      setActiveCategory('all');
    }
  }, [isOpen]);

  const triggerPickerToast = (msg: string) => {
    setCustomToast(msg);
    setTimeout(() => setCustomToast(null), 2000);
  };

  const handleSlotClick = (index: number) => {
    soundFX.playClick();
    triggerHaptic('selection');
    setSelectedSlotIndex(index);
    if (!isCustomizeMode) {
      setIsCustomizeMode(true);
    }
  };

  const handleResetDefaults = () => {
    soundFX.playClick();
    triggerHaptic('medium');
    setQuickReactions(DEFAULT_6_REACTIONS);
    saveStoredQuickReactions(DEFAULT_6_REACTIONS);
    if (onQuickReactionsChange) {
      onQuickReactionsChange(DEFAULT_6_REACTIONS);
    }
    triggerPickerToast('Reset to default reactions');
  };

  const handleEmojiClick = (emoji: string) => {
    soundFX.playClick();
    triggerHaptic('light');

    if (isCustomizeMode) {
      // Replace the active quick reaction slot
      const nextReactions = [...quickReactions];
      nextReactions[selectedSlotIndex] = emoji;
      setQuickReactions(nextReactions);
      saveStoredQuickReactions(nextReactions);
      if (onQuickReactionsChange) {
        onQuickReactionsChange(nextReactions);
      }
      saveStoredRecentEmoji(emoji);
      setRecentEmojis(getStoredRecentEmojis());
      triggerPickerToast(`Slot ${selectedSlotIndex + 1} updated to ${emoji}`);

      // Auto advance to next slot for easy customization
      setSelectedSlotIndex((prev) => (prev + 1) % 6);
    } else {
      // Normal Reaction mode: Select emoji for message reaction
      saveStoredRecentEmoji(emoji);
      onSelectReaction(emoji);
      onClose();
    }
  };

  const filteredEmojis = useMemo(() => {
    let list = EMOJI_DATABASE;

    if (activeCategory === 'recent') {
      const recentSet = new Set(recentEmojis);
      const matched = EMOJI_DATABASE.filter((e) => recentSet.has(e.char));
      // Also add any recent emojis not in database
      const existingChars = new Set(matched.map((m) => m.char));
      const extra = recentEmojis
        .filter((r) => !existingChars.has(r))
        .map((r) => ({ char: r, name: 'Recent', category: 'recent', keywords: ['recent'] }));
      return [...matched, ...extra];
    }

    if (activeCategory !== 'all') {
      list = list.filter((e) => e.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return list.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.keywords.some((k) => k.toLowerCase().includes(q)) ||
          e.char === q
      );
    }

    return list;
  }, [activeCategory, searchQuery, recentEmojis]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-[6px]">
        {/* Backdrop click dismiss */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 cursor-pointer"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.95 }}
          transition={{ type: 'spring', damping: 26, stiffness: 340 }}
          className="relative z-10 w-full max-w-[360px] bg-[#1A1A1A] border border-zinc-800 rounded-t-[28px] sm:rounded-[28px] p-4 text-white shadow-2xl flex flex-col max-h-[85vh] overflow-hidden select-none"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
            <div>
              <h3 className="text-[16px] font-bold text-white tracking-tight flex items-center space-x-1.5">
                <span>{isCustomizeMode ? 'Customize Reactions' : 'Reactions'}</span>
              </h3>
              <p className="text-[11px] text-zinc-400">
                {isCustomizeMode
                  ? 'Tap a slot above, then pick an emoji below'
                  : 'Tap any emoji to react'}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  triggerHaptic('medium');
                  setIsCustomizeMode(!isCustomizeMode);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isCustomizeMode
                    ? 'bg-[#FF4D6D] text-white shadow-lg shadow-[#FF4D6D]/30'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700'
                }`}
              >
                {isCustomizeMode ? 'Done' : 'Customize'}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick 6 Reactions Bar / Customize Slots */}
          <div className="mt-3 p-2 bg-[#242424] border border-zinc-700/60 rounded-2xl shadow-inner">
            <div className="flex items-center justify-between px-1 mb-1.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">
                {isCustomizeMode ? `Customizing Slot ${selectedSlotIndex + 1} of 6` : 'Quick Reactions'}
              </span>
              {isCustomizeMode && (
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="flex items-center space-x-1 text-[10px] text-orange-400 hover:text-orange-300 font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  <span>Reset default</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-6 gap-1.5 text-center">
              {quickReactions.map((emoji, idx) => {
                const isCurrentActiveSlot = isCustomizeMode && selectedSlotIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (isCustomizeMode) {
                        handleSlotClick(idx);
                      } else {
                        handleEmojiClick(emoji);
                      }
                    }}
                    className={`relative py-1.5 rounded-xl text-2xl transition-all duration-150 transform hover:scale-110 active:scale-95 cursor-pointer ${
                      isCurrentActiveSlot
                        ? 'bg-[#FF4D6D]/30 ring-2 ring-[#FF4D6D] scale-105 shadow-md'
                        : isCustomizeMode
                        ? 'bg-zinc-800/80 hover:bg-zinc-700 border border-zinc-700/60'
                        : 'hover:bg-white/10'
                    }`}
                  >
                    <span>{emoji}</span>
                    {isCustomizeMode && (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-zinc-900 border border-zinc-700 rounded-full text-[8px] font-bold text-zinc-400 flex items-center justify-center">
                        {idx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-3 relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search emojis..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-full pl-8 pr-8 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-700 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="mt-2.5 flex space-x-1 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
            {CATEGORIES.map((cat) => {
              const IconComp = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    triggerHaptic('light');
                    setActiveCategory(cat.id);
                  }}
                  className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800/80'
                  }`}
                >
                  <IconComp className="w-3 h-3" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Emoji Grid (Scrollable) */}
          <div className="mt-2 flex-1 overflow-y-auto max-h-[220px] p-1 bg-zinc-950/60 rounded-2xl border border-zinc-800/60">
            {filteredEmojis.length > 0 ? (
              <div className="grid grid-cols-6 gap-1 text-2xl text-center">
                {filteredEmojis.map((item, index) => (
                  <button
                    key={`${item.char}-${index}`}
                    type="button"
                    onClick={() => handleEmojiClick(item.char)}
                    title={item.name}
                    className="p-1.5 rounded-xl hover:bg-white/15 active:scale-90 transition-transform duration-100 flex items-center justify-center cursor-pointer select-none"
                  >
                    <span>{item.char}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-zinc-500">
                No emojis matching "{searchQuery}"
              </div>
            )}
          </div>

          {/* Custom Toast Indicator */}
          {customToast && (
            <div className="mt-2 py-1 px-3 bg-zinc-800 border border-zinc-700 text-center rounded-full text-[11px] font-bold text-zinc-200 animate-in fade-in slide-in-from-bottom-1">
              {customToast}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
