// Shared consent record: only an already-requested, verified account can be finalized.
export const CONSENT_VERSION = 'monthly-magazine-v1';
export const MAGAZINE_RETURN = 'https://9works.kr/my.html?magazine=verified#subscription';
export async function sendMagazineVerification(a, auth, user) {
  auth.languageCode = 'ko';
  await a.sendEmailVerification(user, {url: MAGAZINE_RETURN, handleCodeInApp: false});
}
export async function finalizeRequestedSubscription(d, db, a, auth, user) {
  if (!user || auth.currentUser?.uid !== user.uid) return 'login';
  await a.reload(user);
  if (!user.emailVerified || !user.email) return 'pending';
  await user.getIdToken(true);
  if (auth.currentUser?.uid !== user.uid) return 'login';
  const ref = d.doc(db, 'magazineSubscriptions', user.uid);
  return d.runTransaction(db, async tx => {
    if (auth.currentUser?.uid !== user.uid) return 'login';
    const snap = await tx.get(ref);
    const record = snap.exists() ? snap.data() : null;
    if (!record || record.uid !== user.uid || record.email !== user.email ||
        record.consentVersion !== CONSENT_VERSION) return 'none';
    if (record.state === 'subscribed') return 'subscribed';
    if (record.state !== 'requested') return 'none';
    tx.set(ref, {uid:user.uid,email:user.email,state:'subscribed',
      consentVersion:CONSENT_VERSION,updatedAt:d.serverTimestamp()});
    return 'subscribed';
  });
}
