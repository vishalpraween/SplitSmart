# SplitSmart APK: free build, free sync, no subscription

You will end up with an APK file you can send to friends. All phones sync live through one free Firebase database.
Everything below is free. You need a Google account and a GitHub account. No credit card.

## Part 1: Firebase (the free shared database), about 10 minutes
1. Go to https://console.firebase.google.com and create a project. Stay on the free **Spark** plan.
2. **Build > Authentication > Get started > Sign-in method**: turn on **Email/Password**.
3. **Build > Firestore Database > Create database** (production mode, a region near you).
4. In Firestore open the **Rules** tab, delete what is there, paste the contents of `firestore.rules` from this folder, press **Publish**.
5. **Project settings (gear icon) > Your apps > Add app > Web (`</>`)**. Register it and copy the config values
   (apiKey, authDomain, projectId, appId).
6. Open `web/index.html` in any text editor. Near the top find `FIREBASE_CONFIG` and paste your four values between the quotes.

## Part 2: GitHub builds the APK for you (free), about 15 minutes
1. Create a GitHub account, then **New repository**. Make it **Public** (free build minutes are for public repositories).
   Your code will be public. That is fine: Firebase keys are meant to be public, and `firestore.rules` protects the data.
2. Upload every file of this folder into the repository (**Add file > Upload files**).
3. The hidden folder `.github` may not upload by drag and drop. If `Actions` shows no workflow:
   **Add file > Create new file**, type the name `.github/workflows/build-apk.yml`, paste the contents of that file, commit.
4. Open the **Actions** tab, choose **Build Android APK**, press **Run workflow**. Wait about 10 minutes for a green tick.
5. Open the finished run, scroll to **Artifacts**, download **SplitSmart-APK**, unzip it. Inside is `app-debug.apk`.

If the run turns red: open the failed step, copy the last 30 lines of the error, and send them to me.

## Part 3: Install and connect everyone
1. Send `app-debug.apk` to your friends (WhatsApp, Drive, Bluetooth). On their phone, open it and allow
   "Install unknown apps" for that app when asked. Play Protect may warn that it is not from the Play Store. This is expected.
2. Each person opens the app, taps **Create account** (email and a 6+ character password), and picks a name.
3. One person taps **Create space** and sends the invite link or code from **Profile**. Others choose **Join** and paste the code.
4. Add an expense. It appears on every phone within a second or two while they have the app open.

## What is in the app
Live sync, comments, voice typing (English and Hindi), receipt photo and scan (reads on first use needs internet),
item-wise splits, recurring expenses, budgets and forecast, charts and calendar, monthly report, trip summary,
two-step payments (payer marks paid, receiver confirms), UPI pay links and QR, Excel and CSV export through the share sheet,
group admins and member removal, edit history log, PIN app lock, daily "you owe" reminder, contacts picker,
Hindi screens (main screens), first-use tour.

## Honest limits
- **Notifications when the app is closed** need Firebase Cloud Functions, which require a billing account. Not included.
  You get live alerts while the app is open or just minimised, plus the daily reminder set on your own phone.
- **UPI** opens your UPI app. Nothing confirms a bank payment. The confirm step is between friends.
- **Debug APK**: updates mean sending a new APK. Installing over the old one keeps your account.
- **Free limits** (Firebase Spark, checked December 2026): 50K reads and 20K writes per day, 1 GiB stored. Fine for friend groups.
- **Receipt scan** loads its reader from the internet the first time, and can misread bills. Always check amounts.
- **PIN lock** blocks casual access to the app. It is not a replacement for your phone's screen lock.
- **Untested on a real phone.** I tested the logic with simulated phones and Firebase, but not the Android build itself.
  Expect to send me one or two error messages or screenshots. Rules were also not run in Firebase's emulator:
  check them in the Rules Playground and test with two accounts before trusting the app with real money records.
