-- Sample content taken from the Jemaw Events flyer.
-- Safe to run more than once: rows with these ids are skipped if they exist.
-- Edit or delete any of it from the admin after launch.

INSERT OR IGNORE INTO items (id, name_en, name_am, desc_en, desc_am, icon, sort) VALUES
 (1, 'Instagram feed post', 'የኢንስታግራም ፖስት', 'A promotional post on our Instagram feed.', 'በኢንስታግራም ገጻችን ላይ የሚለጠፍ የማስተዋወቂያ ፖስት።', 'instagram', 10),
 (2, 'Instagram story promotion', 'የኢንስታግራም ስቶሪ ማስተዋወቂያ', 'A dedicated story promoting your event.', 'ዝግጅትዎን የሚያስተዋውቅ የተለየ ስቶሪ።', 'instagram', 20),
 (3, 'TikTok post or video', 'የቲክቶክ ፖስት ወይም ቪዲዮ', 'A promotional post or video on TikTok.', 'በቲክቶክ ላይ የማስተዋወቂያ ፖስት ወይም ቪዲዮ።', 'tiktok', 30),
 (4, 'Engaging TikTok caption', 'ቀልብ የሚስብ የቲክቶክ ጽሑፍ', 'An event-focused caption written to get attention.', 'በዝግጅትዎ ላይ ያተኮረ ትኩረት የሚስብ ጽሑፍ።', 'tiktok', 40),
 (5, 'Facebook post', 'የፌስቡክ ፖስት', 'A dedicated promotional post on Facebook.', 'በፌስቡክ ላይ የተለየ የማስተዋወቂያ ፖስት።', 'facebook', 50),
 (6, 'Event details and call to action', 'የዝግጅት መረጃ እና የተግባር ጥሪ', 'Your event details with a clear next step, like buying tickets.', 'የዝግጅትዎ ዝርዝር መረጃ ከግልጽ ቀጣይ እርምጃ ጋር፣ ለምሳሌ ትኬት መግዛት።', 'facebook', 60),
 (7, 'Continuous story pushes', 'ተከታታይ የስቶሪ ማስታወቂያዎች', 'Repeated stories across our platforms to boost last-minute awareness.', 'የመጨረሻ ሰዓት ተሳትፎን ለማሳደግ በገጾቻችን ላይ ተደጋጋሚ ስቶሪዎች።', 'story', 70),
 (8, 'Dedicated promotion video', 'የተለየ የማስተዋወቂያ ቪዲዮ', 'A video made for your event and shared across our platforms.', 'ለዝግጅትዎ ተሰርቶ በገጾቻችን ላይ የሚጋራ ቪዲዮ።', 'video', 80),
 (9, 'Top 3 Weekly Events List', 'የሳምንቱ ምርጥ 3 ዝግጅቶች ዝርዝር', 'Your event featured in our weekly Top 3 list, reaching a wider audience.', 'ዝግጅትዎ በሳምንታዊው ምርጥ 3 ዝርዝራችን ውስጥ ተካቶ ብዙ ሰው ጋር ይደርሳል።', 'list', 90);

INSERT OR IGNORE INTO packages (id, kind, name_en, name_am, desc_en, desc_am, price, badge_en, badge_am, visible, sort) VALUES
 (1, 'package', 'Multi-platform promotion', 'የብዙ መድረክ ማስተዋወቂያ', 'Your event promoted on Instagram, TikTok and Facebook, with story pushes until event day.', 'ዝግጅትዎ በኢንስታግራም፣ ቲክቶክ እና ፌስቡክ ላይ ይተዋወቃል፤ እስከ ዝግጅቱ ቀን ድረስ ስቶሪዎችን እንለጥፋለን።', NULL, 'Most popular', 'ተመራጭ', 1, 10),
 (2, 'package', 'Event promotion video', 'የዝግጅት ማስተዋወቂያ ቪዲዮ', 'A dedicated video created to promote your event across our platforms.', 'ዝግጅትዎን በገጾቻችን ላይ ለማስተዋወቅ የሚሰራ የተለየ ቪዲዮ።', 7000, '', '', 1, 20),
 (3, 'package', 'Top 3 Weekly Events feature', 'በሳምንቱ ምርጥ 3 ዝግጅቶች መካተት', 'Your event featured in our Top 3 Weekly Events List, reaching a wider audience.', 'ዝግጅትዎ በሳምንቱ ምርጥ 3 ዝግጅቶች ዝርዝራችን ውስጥ ተካቶ ብዙ ሰው ጋር ይደርሳል።', 5000, '', '', 1, 30),
 (4, 'bundle', 'Video + Top 3 bundle', 'ቪዲዮ + ምርጥ 3 ጥቅል', 'Both the promotion video and a Top 3 Weekly feature, for less. (Sample bundle: change or remove it in the admin.)', 'የማስተዋወቂያ ቪዲዮውንም የምርጥ 3 ቦታውንም በቅናሽ ዋጋ ያግኙ።', 11000, 'Best value', 'ምርጥ ዋጋ', 1, 40);

INSERT OR IGNORE INTO package_items (package_id, item_id, sort) VALUES
 (1, 1, 1), (1, 2, 2), (1, 3, 3), (1, 4, 4), (1, 5, 5), (1, 6, 6), (1, 7, 7),
 (2, 8, 1),
 (3, 9, 1);

INSERT OR IGNORE INTO bundle_packages (bundle_id, package_id, sort) VALUES
 (4, 2, 1), (4, 3, 2);

INSERT OR IGNORE INTO faqs (id, q_en, q_am, a_en, a_am, sort) VALUES
 (1, 'How do I book?', 'እንዴት ማስያዝ እችላለሁ?', 'Call us on the number on this page. We will agree the package, dates and payment on the call.', 'በዚህ ገጽ ላይ ባለው ስልክ ቁጥር ይደውሉልን። ፓኬጁን፣ ቀኑን እና ክፍያውን በስልክ እንስማማለን።', 10),
 (2, 'When should I call?', 'መቼ ልደውል?', 'As soon as your event date is set, so we can plan your posts and story pushes in time.', 'የዝግጅትዎ ቀን እንደተወሰነ፣ ፖስቶችዎንና ስቶሪዎችዎን በጊዜ እንድናዘጋጅ ይደውሉ።', 20),
 (3, 'What do I need to send?', 'ምን መላክ አለብኝ?', 'Event name, date, venue, time, ticket price or booking information, highlights, contact details, and your poster if you have one.', 'የዝግጅቱ ስም፣ ቀን፣ ቦታ፣ ሰዓት፣ የትኬት ዋጋ ወይም የመመዝገቢያ መረጃ፣ ዋና ዋና ነጥቦች፣ የመገኛ አድራሻ፣ እንዲሁም ካለዎት ፖስተርዎን።', 30),
 (4, 'How do I pay?', 'እንዴት እከፍላለሁ?', 'Payment details are agreed when you call to book.', 'የክፍያ ሁኔታ ለማስያዝ ሲደውሉ ይወሰናል።', 40);

-- Placeholder phone number: change it in Admin > Settings before launch.
INSERT OR IGNORE INTO settings (key, value) VALUES
 ('phone', '+251 900 000 000'),
 ('hours_en', ''),
 ('hours_am', ''),
 ('instagram_url', ''),
 ('tiktok_url', ''),
 ('facebook_url', ''),
 ('telegram_url', ''),
 ('followers_instagram', ''),
 ('followers_tiktok', ''),
 ('followers_facebook', ''),
 ('followers_telegram', '');
