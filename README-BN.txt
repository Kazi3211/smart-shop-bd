SMART SHOP BD — STARTER APP
===========================

এই ZIP-এ একটি responsive PWA starter app আছে।
এটি এক দোকানের পণ্য ক্যাটালগ, কার্ট, WhatsApp order এবং browser-local admin panel দেয়।

শুরু করার নিয়ম
1. ZIP Extract করুন।
2. index.html সরাসরি ব্রাউজারে খুলে UI পরীক্ষা করুন।
3. PWA install/offline feature পরীক্ষা করতে HTTPS hosting প্রয়োজন।
4. ফাইলগুলো GitHub repository-তে upload করে GitHub Pages চালু করতে পারেন।
5. Admin বাটনে ক্লিক করুন। Default PIN: 1234। প্রথমেই PIN বদলান।
6. Admin থেকে দোকানের নাম এবং WhatsApp নম্বর country code-সহ দিন। উদাহরণ: 8801XXXXXXXXX
7. পণ্য যোগ করুন। পণ্যের ছবি URL দিলে অনলাইনে থাকা image URL ব্যবহার করুন।
8. Export Data দিয়ে backup নিন।

গুরুত্বপূর্ণ সীমাবদ্ধতা
- এটি একটি MVP/demo starter, production-ready multi-vendor platform নয়।
- পণ্য ও সেটিংস শুধু যে browser/device-এ যোগ করা হয় সেই browser-এর Local Storage-এ থাকে।
- আলাদা customer-দের মধ্যে পণ্য/অর্ডার sync হয় না।
- Admin PIN browser-এ সংরক্ষিত; এটি নিরাপদ server authentication নয়।
- Payment gateway, cloud database, customer accounts, order management server-side নেই।
- Google Play Store-এ সরাসরি upload করার AAB ফাইল এই ZIP-এ নেই। Play Store-এর জন্য Android build/wrapper, signing, testing, store listing এবং policy review দরকার।
- Play Store-এর developer registration fee আলাদা; এই starter file বিনামূল্যে।

প্রকাশের আগে অবশ্যই
- নিজের নাম, সাপোর্ট ইমেইল, WhatsApp নম্বর ও Privacy Policy ঠিক করুন।
- সব বাটন ও অর্ডার নিজে পরীক্ষা করুন।
- Google Play-এর বর্তমান নীতিমালা মেনে Data safety, content rating, app access ও store listing পূরণ করুন।
- বাস্তব customer data নেওয়ার আগে নিরাপদ backend যোগ করুন।
