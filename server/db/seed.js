/**
 * Coy Discover — Database Seed Script
 *
 * Seeds 31 profiles (1 current user + 30 mock profiles) and pre-seeds
 * strategic swipe data to enable all demo scenarios:
 *
 *   - 8 profiles have already liked the current user → instant match on user's like
 *   - 3 profiles the current user has already liked (one-sided, no reciprocation)
 *   - 2 profiles the current user has already passed on
 *   - 17 undiscovered profiles → appear fresh in the feed
 *
 * This ensures we can demonstrate:
 *   ✓ Mutual match (user likes someone who already liked them)
 *   ✓ One-sided like (user likes, but other hasn't liked → no match)
 *   ✓ One-sided incoming (someone liked user, user passes → no match revealed)
 *   ✓ Fresh profiles with no prior interaction
 */

const path = require('path');
const fs = require('fs');
const initSqlJs = require('sql.js');

const DB_PATH = path.join(__dirname, 'coy.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

function seedRawDb(db, { quiet = false } = {}) {
  // Apply schema
  const schema = fs.readFileSync(SCHEMA_PATH, 'utf-8');
  db.exec(schema);
  if (!quiet) console.log('  Schema applied.');

  // ─── Current User (id = 1) ───────────────────────────────────────
  const currentUser = {
    name: 'Kabir', age: 24,
    photo: 'https://i.pravatar.cc/400?img=11',
    bio: 'Product designer by day, balcony gardener by night. Looking for someone to debate film scores with over iced lattes.',
    city: 'Indore', college: 'IIT Indore',
    interests: JSON.stringify(['Architecture', 'Espresso', 'Film Scores', 'Balcony Gardening', 'Contemporary Fiction']),
  };

  // ─── 30 Mock Profiles ────────────────────────────────────────────
  const profiles = [
    // --- PROFILES THAT HAVE ALREADY LIKED KABIR (IDs 2–9) ---
    {
      name: 'Ananya', age: 22,
      photo: 'https://i.pravatar.cc/400?img=5',
      bio: 'Coffee enthusiast, weekend explorer, and always looking for new adventures with warm conversations.',
      city: 'Indore', college: 'Medi-Caps University',
      interests: JSON.stringify(['Coffee', 'Indie Pop', 'Travel', 'Film Photography', 'Cinema']),
    },
    {
      name: 'Meera', age: 23,
      photo: 'https://i.pravatar.cc/400?img=9',
      bio: 'Canvas painter who believes every color tells a story. Let\'s find ours over chai and sunsets.',
      city: 'Mumbai', college: 'Sir JJ School of Art',
      interests: JSON.stringify(['Painting', 'Chai', 'Sunsets', 'Museums', 'Jazz']),
    },
    {
      name: 'Priya', age: 21,
      photo: 'https://i.pravatar.cc/400?img=25',
      bio: 'Third-year literature student. Currently reading Murakami and craving good biryani.',
      city: 'Hyderabad', college: 'IIIT Hyderabad',
      interests: JSON.stringify(['Literature', 'Biryani', 'Journaling', 'Podcasts', 'Yoga']),
    },
    {
      name: 'Riya', age: 24,
      photo: 'https://i.pravatar.cc/400?img=32',
      bio: 'UX researcher who thinks the best interfaces are human conversations. Dog mom to a golden retriever.',
      city: 'Bangalore', college: 'NID Bangalore',
      interests: JSON.stringify(['Design', 'Dogs', 'Hiking', 'Board Games', 'Thrift Shopping']),
    },
    {
      name: 'Ishita', age: 22,
      photo: 'https://i.pravatar.cc/400?img=20',
      bio: 'Amateur astronomer and full-time dreamer. Looking for someone to stargaze with on rooftops.',
      city: 'Jaipur', college: 'MNIT Jaipur',
      interests: JSON.stringify(['Astronomy', 'Rooftops', 'Poetry', 'Old Hindi Songs', 'Sketching']),
    },
    {
      name: 'Tara', age: 24,
      photo: 'https://i.pravatar.cc/400?img=47',
      bio: 'Dance instructor and weekend baker. I believe life is better with rhythm and freshly baked bread.',
      city: 'Pune', college: 'FLAME University',
      interests: JSON.stringify(['Dance', 'Baking', 'Kathak', 'Farmers Markets', 'Vinyl Records']),
    },
    {
      name: 'Nisha', age: 23,
      photo: 'https://i.pravatar.cc/400?img=44',
      bio: 'Environmental science student passionate about sustainable living and street food adventures.',
      city: 'Delhi', college: 'JNU',
      interests: JSON.stringify(['Sustainability', 'Street Food', 'Cycling', 'Documentaries', 'Plants']),
    },
    {
      name: 'Kavya', age: 25,
      photo: 'https://i.pravatar.cc/400?img=45',
      bio: 'Journalist chasing stories and sunrises. Looking for a co-conspirator in weekend road trips.',
      city: 'Indore', college: 'Devi Ahilya University',
      interests: JSON.stringify(['Writing', 'Road Trips', 'Photography', 'Espresso', 'Live Music']),
    },

    // --- UNDISCOVERED PROFILES (IDs 10–31) ---
    {
      name: 'Rohan', age: 25,
      photo: 'https://i.pravatar.cc/400?img=12',
      bio: 'Architect who finds beauty in brutalism and comfort in bookstore cafes. Weekend trail runner.',
      city: 'Indore', college: 'IPS Academy',
      interests: JSON.stringify(['Architecture', 'Trail Running', 'Bookstores', 'Coffee', 'Sketching']),
    },
    {
      name: 'Aisha', age: 21,
      photo: 'https://i.pravatar.cc/400?img=23',
      bio: 'First-generation coder building apps that matter. Can talk about anime for hours.',
      city: 'Chennai', college: 'Anna University',
      interests: JSON.stringify(['Coding', 'Anime', 'Ramen', 'Hackathons', 'K-pop']),
    },
    {
      name: 'Vikram', age: 26,
      photo: 'https://i.pravatar.cc/400?img=53',
      bio: 'Clinical psychologist in training. Fascinated by what makes people tick. Great listener, decent cook.',
      city: 'Mumbai', college: 'TISS Mumbai',
      interests: JSON.stringify(['Psychology', 'Cooking', 'Board Games', 'Classical Music', 'Meditation']),
    },
    {
      name: 'Diya', age: 22,
      photo: 'https://i.pravatar.cc/400?img=38',
      bio: 'Fashion design student who thrifts vintage sarees. Believer in sustainable style and spicy chai.',
      city: 'Ahmedabad', college: 'NIFT Gandhinagar',
      interests: JSON.stringify(['Fashion', 'Thrifting', 'Chai', 'Embroidery', 'Flea Markets']),
    },
    {
      name: 'Arjun', age: 24,
      photo: 'https://i.pravatar.cc/400?img=59',
      bio: 'Data scientist who geeks out over cricket stats and specialty coffee. Weekend mountaineer.',
      city: 'Bangalore', college: 'IISc Bangalore',
      interests: JSON.stringify(['Data Science', 'Cricket', 'Coffee', 'Trekking', 'Chess']),
    },
    {
      name: 'Simran', age: 23,
      photo: 'https://i.pravatar.cc/400?img=24',
      bio: 'Vocal coach and bathroom singer extraordinaire. Looking for a duet partner for life.',
      city: 'Chandigarh', college: 'Punjab University',
      interests: JSON.stringify(['Singing', 'Bollywood', 'Guitar', 'Karaoke', 'Cooking']),
    },
    {
      name: 'Aditya', age: 25,
      photo: 'https://i.pravatar.cc/400?img=14',
      bio: 'Startup founder building in ed-tech. I unwind with long drives, lo-fi music, and masala dosa.',
      city: 'Hyderabad', college: 'BITS Pilani',
      interests: JSON.stringify(['Startups', 'Lo-fi Music', 'Dosa', 'Long Drives', 'Reading']),
    },
    {
      name: 'Zara', age: 22,
      photo: 'https://i.pravatar.cc/400?img=35',
      bio: 'Graphic novelist working on my debut. I draw people on the metro and collect vintage postcards.',
      city: 'Delhi', college: 'Delhi College of Art',
      interests: JSON.stringify(['Comics', 'Illustration', 'Metro Sketching', 'Postcards', 'Zines']),
    },
    {
      name: 'Karan', age: 26,
      photo: 'https://i.pravatar.cc/400?img=52',
      bio: 'Lawyer who argues for a living but is surprisingly agreeable on dinner plans. Jazz bar regular.',
      city: 'Mumbai', college: 'Government Law College',
      interests: JSON.stringify(['Law', 'Jazz', 'Wine', 'Debating', 'History']),
    },
    {
      name: 'Neha', age: 24,
      photo: 'https://i.pravatar.cc/400?img=26',
      bio: 'Wildlife photographer who can identify 200 bird species. Looking for a fellow nature nerd.',
      city: 'Raipur', college: 'NIT Raipur',
      interests: JSON.stringify(['Wildlife Photography', 'Birding', 'Nature', 'Camping', 'Conservation']),
    },
    {
      name: 'Siddharth', age: 23,
      photo: 'https://i.pravatar.cc/400?img=15',
      bio: 'Medical student who prescribes laughter as the best medicine. Competitive badminton player.',
      city: 'Indore', college: 'MGM Medical College',
      interests: JSON.stringify(['Medicine', 'Badminton', 'Stand-up Comedy', 'Cooking', 'Fitness']),
    },
    {
      name: 'Pooja', age: 21,
      photo: 'https://i.pravatar.cc/400?img=43',
      bio: 'Physics major who thinks the universe is poetry written in math. Weekend pottery enthusiast.',
      city: 'Varanasi', college: 'BHU',
      interests: JSON.stringify(['Physics', 'Pottery', 'Poetry', 'Classical Dance', 'Astronomy']),
    },
    {
      name: 'Rahul', age: 27,
      photo: 'https://i.pravatar.cc/400?img=60',
      bio: 'Chef at a farm-to-table restaurant. I express love through food and believe in second helpings.',
      city: 'Goa', college: 'IHM Goa',
      interests: JSON.stringify(['Cooking', 'Farming', 'Surfing', 'Wine', 'Sunsets']),
    },
    {
      name: 'Aditi', age: 22,
      photo: 'https://i.pravatar.cc/400?img=36',
      bio: 'Classical dancer learning contemporary. Life motto: move with intention, rest without guilt.',
      city: 'Lucknow', college: 'Bhatkhande University',
      interests: JSON.stringify(['Bharatanatyam', 'Contemporary Dance', 'Yoga', 'Tea', 'Philosophy']),
    },
    {
      name: 'Dev', age: 24,
      photo: 'https://i.pravatar.cc/400?img=57',
      bio: 'Full-stack developer and open-source contributor. Weekend DJ who takes music very seriously.',
      city: 'Pune', college: 'COEP Pune',
      interests: JSON.stringify(['Coding', 'DJing', 'Electronic Music', 'Gaming', 'Cycling']),
    },
    {
      name: 'Shreya', age: 23,
      photo: 'https://i.pravatar.cc/400?img=10',
      bio: 'Architecture student obsessed with mid-century design. I make a mean filter coffee.',
      city: 'Bangalore', college: 'RV College',
      interests: JSON.stringify(['Architecture', 'Coffee', 'Interior Design', 'Vintage', 'Sketching']),
    },
    {
      name: 'Aryan', age: 25,
      photo: 'https://i.pravatar.cc/400?img=56',
      bio: 'Documentary filmmaker exploring India one story at a time. Looking for meaningful, not perfect.',
      city: 'Delhi', college: 'FTII',
      interests: JSON.stringify(['Filmmaking', 'Travel', 'Storytelling', 'Photography', 'Street Food']),
    },
    {
      name: 'Mira', age: 21,
      photo: 'https://i.pravatar.cc/400?img=37',
      bio: 'Marine biology student who dreams of coral reefs. Currently landlocked and looking for adventure.',
      city: 'Bhopal', college: 'MANIT Bhopal',
      interests: JSON.stringify(['Marine Biology', 'Scuba Diving', 'Aquariums', 'Painting', 'Hiking']),
    },
    {
      name: 'Nikhil', age: 26,
      photo: 'https://i.pravatar.cc/400?img=13',
      bio: 'Investment banker trying to find work-life balance. Weekend cyclist and amateur photographer.',
      city: 'Mumbai', college: 'IIM Ahmedabad',
      interests: JSON.stringify(['Finance', 'Cycling', 'Photography', 'Wine Tasting', 'Travel']),
    },
    {
      name: 'Tanvi', age: 22,
      photo: 'https://i.pravatar.cc/400?img=42',
      bio: 'Biotech researcher by day, slam poet by night. Looking for someone who appreciates both.',
      city: 'Indore', college: 'IIT Indore',
      interests: JSON.stringify(['Biotech', 'Poetry Slams', 'Open Mics', 'Science Fiction', 'Chai']),
    },
    {
      name: 'Harsh', age: 23,
      photo: 'https://i.pravatar.cc/400?img=58',
      bio: 'Mechanical engineer who builds robots for fun. Looking for someone as driven and curious as I am.',
      city: 'Ahmedabad', college: 'IIT Gandhinagar',
      interests: JSON.stringify(['Robotics', 'Formula 1', 'Gaming', '3D Printing', 'Science Museums']),
    },
    {
      name: 'Saanvi', age: 24,
      photo: 'https://i.pravatar.cc/400?img=48',
      bio: 'Public health researcher working on rural healthcare. Weekend watercolorist and cat person.',
      city: 'Jaipur', college: 'AIIMS Jodhpur',
      interests: JSON.stringify(['Public Health', 'Watercolors', 'Cats', 'Volunteering', 'Reading']),
    },
  ];

  // ─── Insert All Users (in transaction) ───────────────────────────
  db.run('BEGIN TRANSACTION;');

  // Insert current user (id = 1)
  db.run(
    'INSERT INTO users (name, age, photo, bio, city, college, interests, is_current) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [currentUser.name, currentUser.age, currentUser.photo, currentUser.bio, currentUser.city, currentUser.college, currentUser.interests, 1]
  );

  // Insert 30 mock profiles (ids 2–31)
  for (const p of profiles) {
    db.run(
      'INSERT INTO users (name, age, photo, bio, city, college, interests, is_current) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [p.name, p.age, p.photo, p.bio, p.city, p.college, p.interests, 0]
    );
  }

  db.run('COMMIT;');
  console.log(`  Inserted ${1 + profiles.length} users (1 current + ${profiles.length} profiles).`);

  // ─── Pre-seed Swipe Data (in transaction) ────────────────────────
  //
  // 1. Profiles 2–9 have LIKED Kabir → instant match on Kabir's like
  // 2. Kabir has LIKED profiles 10–12 → one-sided outgoing, no match
  // 3. Kabir has PASSED on profiles 13–14 → won't appear in feed
  // 4. Profiles 15–31 are undiscovered → fresh in feed
  //
  db.run('BEGIN TRANSACTION;');

  // 1. Incoming likes from profiles 2–9
  for (let pid = 2; pid <= 9; pid++) {
    db.run('INSERT INTO swipes (swiper_id, swiped_id, action) VALUES (?, ?, ?)', [pid, 1, 'like']);
  }

  // 2. Kabir's outgoing likes to profiles 10–12 (no reciprocation)
  for (let pid = 10; pid <= 12; pid++) {
    db.run('INSERT INTO swipes (swiper_id, swiped_id, action) VALUES (?, ?, ?)', [1, pid, 'like']);
  }

  // 3. Kabir passed on profiles 13–14
  for (let pid = 13; pid <= 14; pid++) {
    db.run('INSERT INTO swipes (swiper_id, swiped_id, action) VALUES (?, ?, ?)', [1, pid, 'pass']);
  }

  db.run('COMMIT;');

  if (!quiet) {
    const incomingLikes = 8;
    const outgoingLikes = 3;
    const outgoingPasses = 2;
    const undiscovered = profiles.length - incomingLikes - outgoingLikes - outgoingPasses;

    console.log(`  Seeded swipe data:`);
    console.log(`    ${incomingLikes} profiles have liked Kabir (instant match opportunities)`);
    console.log(`    ${outgoingLikes} profiles Kabir has liked (one-sided, no match)`);
    console.log(`    ${outgoingPasses} profiles Kabir has passed on`);
    console.log(`    ${undiscovered} profiles are undiscovered (fresh in feed)`);

    // ─── Verify feed size ──────────────────────────────────────────
    const stmt = db.prepare(
      'SELECT COUNT(*) as count FROM users WHERE is_current = 0 AND id NOT IN (SELECT swiped_id FROM swipes WHERE swiper_id = 1)'
    );
    stmt.step();
    const feedCount = stmt.getAsObject();
    stmt.free();

    console.log(`\n  Feed will show ${feedCount.count} profiles for Kabir.`);
    console.log(`  (8 that liked him + ${feedCount.count - incomingLikes} undiscovered)\n`);
  }
}

async function seed() {
  console.log('\n  Coy Discover — Seeding Database\n');

  if (fs.existsSync(DB_PATH)) {
    fs.unlinkSync(DB_PATH);
    console.log('  Removed existing database.');
  }

  const SQL = await initSqlJs();
  const db = new SQL.Database();

  seedRawDb(db, { quiet: false });

  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);

  db.close();
  console.log('✓ Database seeded successfully.\n');
}

if (require.main === module) {
  seed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
}

module.exports = { seedRawDb, seed };
