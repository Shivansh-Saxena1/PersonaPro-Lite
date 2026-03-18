import { db } from "./firebase";
import { doc, getDoc, setDoc, updateDoc, increment } from "firebase/firestore";

const FREE_TIER_LIMIT = 3; // 3 posts per day

export async function checkUserLimit(userId: string): Promise<{ canGenerate: boolean; remaining: number; isPro: boolean }> {
  const userRef = doc(db, "users", userId);
  const userSnap = await getDoc(userRef);

  const today = new Date().toDateString();

  // 1. If new user, create doc with Trial
  if (!userSnap.exists()) {
    const trialEnd = new Date();
    trialEnd.setDate(trialEnd.getDate() + 7); // 7 days trial

    await setDoc(userRef, {
      isPro: false,
      trialEndsAt: trialEnd,
      dailyUsageCount: 0,
      lastUsageDate: today,
      createdAt: new Date()
    });
    
    return { canGenerate: true, remaining: FREE_TIER_LIMIT, isPro: false };
  }

  const userData = userSnap.data();

  // 2. Check if Pro
  if (userData.isPro) {
    return { canGenerate: true, remaining: Infinity, isPro: true };
  }

  // 3. Check if Trial Active
  const trialEnd = userData.trialEndsAt?.toDate();
  if (trialEnd && new Date() < trialEnd) {
     return { canGenerate: true, remaining: Infinity, isPro: true }; // Treat trial as Pro
  }

  // 4. Check Free Tier Usage
  if (userData.lastUsageDate !== today) {
    // Reset for new day
    await updateDoc(userRef, { dailyUsageCount: 0, lastUsageDate: today });
    return { canGenerate: true, remaining: FREE_TIER_LIMIT, isPro: false };
  }

  const currentCount = userData.dailyUsageCount || 0;
  if (currentCount < FREE_TIER_LIMIT) {
    return { canGenerate: true, remaining: FREE_TIER_LIMIT - currentCount, isPro: false };
  }

  return { canGenerate: false, remaining: 0, isPro: false };
}

export async function incrementUsage(userId: string) {
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, {
    dailyUsageCount: increment(1)
  });
}