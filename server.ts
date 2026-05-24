/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars, no-empty */
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

// Resolve directory paths in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'db.json');

// Ensure database directory and file exist with initial seed data
function initDatabase() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  // Seed default essays in markdown/HTML format corresponding to Olabisi's writing
  const defaultPosts = [
    {
      id: '4',
      slug: 'the-report-card-no-one-asked-for',
      title: 'The Report Card No One Asked For',
      subtitle: 'What if the life you are mourning was never meant to be yours?',
      excerpt: "I stopped writing because I didn't have anything true to say. And I made a promise to myself early on that I would never show up here just to fill space...",
      category: 'ON BEING FOUND',
      date: 'May 2026',
      readTime: '8 min read',
      image: '/images/essay-report-card.jpg',
      published: true,
      featured: true,
      content: `<p>Hey there,</p>
<p>It's been a while. I know.</p>
<p>I didn't stop writing because I was busy. I stopped because I didn't have anything true to say. And I made a promise to myself early on that I would never show up here just to fill space. I write to liberate, not impress — mine first, then yours. If I'm not in a place where I can be honest about what I'm walking through, I stay quiet.</p>
<p>But something has shifted in the past few weeks. Not dramatically. Quietly. Like the moment you finally stop arguing with someone and realize the silence is actually relief.</p>
<p>I need to tell you what I see now, looking back.</p>
<div class="section-break">&#10022;</div>
<p>I'm one of those people. The planners. You know the ones. Before you take any step, you've already calculated what will happen. What should you do in case this happens? What if that happens? You've calculated every possible outcome, and all of that. And oftentimes when things don't go as planned, you begin to lose your peace. And then lose your joy. And you know, at times, things not going as planned doesn't mean things are going bad. It's just that things aren't going in the direction that you thought they would go. But you don't see that in the moment. In the moment, you just feel like something is wrong. Like God is slow. Like maybe you missed your window. Like the plan you built so carefully is falling apart for no good reason.</p>
<p>That was me. From 2022 until now. Looking at my life and thinking, <em>Hmm. I'm not liking what I'm seeing.</em></p>
<p>Here's what I see now.</p>
<p><strong>God wasn't withholding. He was redirecting.</strong></p>
<p>Not because the things I wanted were bad. Not because my ambitions were sinful or my desires were selfish. But because He had something else in mind. Something I couldn't have drafted if I'd been given eternity to plan it. Something that required me to be in a specific place, with a specific set of experiences, carrying a specific weight of disappointment that would later become the exact empathy I needed.</p>
<p>The career pivot I resisted. The relationship I mourned. The timeline I grieved. Every single one was a course correction I mistook for a derailment.</p>
<div class="section-break">&#10022;</div>
<p>Paul writes in Romans that God's will is good, pleasing, and perfect. I've known that verse since childhood. But I treated it like a promise that my plans would work out if I just prayed hard enough. I missed the point.</p>
<p><em>Good</em> means morally excellent — but it also means beneficial in ways I cannot yet perceive. <em>Pleasing</em> means delightful — but not always to my immediate taste. <em>Perfect</em> means complete, fully developed — but development takes time I don't want to spend.</p>
<p>And Ephesians 3:20? "Now to Him who is able to do exceedingly abundantly above all that we ask or think" — I used to read that as God blessing my big dreams. Now I read it as God laughing at the ceiling of my imagination. The best thing I can conceive is the floor of what He has planned.</p>
<blockquote>"God wasn't withholding. He was redirecting. Not because the things I wanted were bad. But because He had something else in mind."</blockquote>
<p>But let me be careful here. I'm not saying God always has a different destination in mind. Sometimes He does. But sometimes — and I think this is more often the case — He wants the same destination, just not through your route.</p>
<p>You planned the straight highway. The fastest path. The one that makes sense on paper. But God sees what that highway skips. The character you won't build. The relationships you won't form. The specific weight of experience you need to carry before you can handle what waits at the end.</p>
<p>So He takes you through the back roads. The delays. The closed doors that force you to knock on ones you would have ignored. The detours that look like mistakes until you realize: you weren't being denied the destination. You were being prepared for it.</p>
<p><strong>The route matters because you matter.</strong> Who you become on the way is as important as where you arrive. And if you force your own path, you might get there — but you'll be the wrong version of yourself for what God actually built.</p>
<div class="section-break">&#10022;</div>
<p>I don't want to sound overly spiritual. Let me be concrete.</p>
<p>There are things I planned for my life — specific, named, prayed-over things — that did not happen. I was angry about some of them as recently as six months ago. I thought God was silent. I thought He was slow. I thought maybe I'd missed my window.</p>
<p>But in the past few weeks, something shifted. Not my circumstances, exactly. My sight. I started seeing how the closed doors pushed me toward open ones I would have never knocked on. How the delays became the exact duration I needed to become someone capable of handling what was coming. How the "wasted" years weren't wasted at all — they were alignment years. God wasn't ignoring my prayers. He was answering them at a level I wasn't mature enough to receive yet.</p>
<p>So here's what I need to say to you, and to myself:</p>
<p><strong>Stop fighting the will of God for your life.</strong></p>
<p>You already know what I'm talking about. You know the area where you've been stubborn. The direction you've been resisting. The whisper you've been drowning out with busyness, or logic, or "just one more year of my plan and then I'll listen."</p>
<p>You know.</p>
<p>And here's the truth that stings: you can fight it. You have free will. You can build your own road, brick by brick, and walk it until your feet bleed. You can achieve everything you planned and still arrive empty, because it wasn't the destination God was building you for.</p>
<p>Or.</p>
<p>You can surrender. Not the passive, defeated kind. The active, strategic kind where you say: "I don't see it yet. I don't even like how this looks right now. But I've exhausted my own wisdom, and I'm tired of losing peace over things You never asked me to carry."</p>
<p>I don't know what your specific thing is. Maybe it's a career you need to release. A city you need to leave. A relationship you need to stop forcing. A calling you've been dismissing because it doesn't match your credentials.</p>
<p>But I know this: the time you spend fighting God's direction is time you'll wish you'd spent following it. Not because He's punishing you for delay. But because the life waiting on the other side of your surrender is better than the one you're mourning. And every year you spend arguing is a year you could have been growing into someone who doesn't just tolerate God's will, but delights in it.</p>
<p>May you run out of excuses before you run out of time. May the disappointment of closed doors become the relief of protection you didn't know you needed. May you arrive at a future so good, so pleasing, so perfectly yours, that you stop mourning the one you planned. And may you forgive yourself for the years you spent fighting. God already has.</p>`
    },
    {
      id: '1',
      slug: 'free-at-last',
      title: 'Free At Last',
      subtitle: 'Am I Undeserving?',
      excerpt: "Have you ever found yourself trapped in a cycle of guilt, shame, and unworthiness due to past mistakes? Years ago, in the midst of doing my possible best to deepen my relationship with God, I made a mistake...",
      category: 'FAITH',
      date: 'May 18, 2024',
      readTime: '7 min read',
      image: '/images/free-at-last.jpg',
      published: true,
      content: `<p>Hey there,</p>
<p>Thank you all for subscribing to my blog! Your support means the world to me, and I'm thrilled to have you join this community. The outpouring of love I've received since launching has been truly humbling. For those who are new to this newsletter, please take a moment to read the previous post here.</p>
<p>Have you ever found yourself trapped in a cycle of guilt, shame, and unworthiness due to past mistakes? Years ago, in the midst of doing my possible best to deepen my relationship with God, I made a mistake. Merely labelling it a mistake might be an understatement. I consciously continued to engage in something I knew was wrong. This was something I never imagined I could do (well, until I did 🙈)</p>
<p>Eventually, the cat came out of the bag and as my people would say, the fowl's rear end (yansh 🤣) was exposed. I immediately went into a state of shame, unworthiness, and guilt. I allowed it to consume me to the extent that I began to take the wrong steps in an attempt to rectify my wrongdoing. I allowed the opinions and judgments of others to further compound my feelings of shame and unworthiness. Unable to confide in those around me due to the weight of my shame and guilt, I became isolated in my suffering. It felt as though I was constantly immersed in a sea of guilt, shame and unworthiness, unable to escape its suffocating encirclement.</p>
<div class="section-break">&#10022;</div>
<p>After a while, I began to realize that I had become a mere shadow of my former self. I knew I had to speak to two individuals I trusted. When I told both individuals what happened, they saw the issue as really minute. Like it was not something I was supposed to feel much guilt, shame and unworthiness for. I spoke to these individuals separately and one thing both asked was 'is that everything?' Both individuals seemed to view the issue as trivial, almost inconsequential, and questioned whether it warranted the intense emotions I was experiencing. Their response, while unexpected, brought a sense of relief, as if a weight had been lifted from my shoulders. They both offered good counsel on how to address the issue.</p>
<p>Despite feeling a temporary sense of relief after speaking with my trusted counsellors, the grip of guilt and shame persisted. Occasionally, my thoughts were infiltrated by doubt and self-condemnation. For years, I struggled with these emotions, unable to fully shake off the weight of past transgressions. I thought I had moved on from the situation but the emotional scars remained, thereby undermining my peace.</p>
<div class="section-break">&#10022;</div>
<p>After some years, I got exposed to Apostle Paul's Theology of Righteousness during my level one class in Kenneth Hagin's Rhema Bible Training Center Nigeria. Apostle Paul received a revelation of the God-kind of Righteousness. Righteousness, as he taught, is the ability to stand in the presence of God without the consciousness of sin, guilt, or inferiority as though sin never did exist. God made righteousness available to humanity through the coming of Jesus. His blood served as a sufficient substitute for our sins. Jesus Christ bore our sins on the cross. Romans 5: 17 emphasizes that righteousness is a gift; we don't have to work for it.</p>
<p>This doesn't mean we shouldn't walk worthy of God's calling (Ephesians 4:1). What I am conveying here is that nothing should make you feel guilty, ashamed, and unworthy. Until I came into the understanding of what righteousness means, I struggled with shame, guilt, and unworthiness. I am thankful I was exposed to these truths. Of course, there were times when the devil tried to instill feelings of guilt and unworthiness in me. When that happened, I declared the word of God, my redemptive realities in Ephesians 1 verses 3-14. Verse 7 specifically states that in Him we have redemption through is His blood, the forgiveness of sins…</p>
<div class="section-break">&#10022;</div>
<p>At some point in our lives, we've all done something we aren't proud of. We've all made mistakes; we've all sinned. As long as we take responsibilities for our actions, demonstrate true repentance; turn away from the sin, ask for forgiveness, and do the best we can to live a life that reflects God, we shouldn't allow the devil rob us by instilling shame, guilt and unworthiness.</p>
<p>There is something about people who know about your past; they may not stop associating you from your previous self. Whenever people try to remind you about where you are coming from, you must know where you presently are, so that you can say to yourself "That was in the past, I'm forgiven of the Lord". There are some individuals who will never forgive you for your past bad behaviour, they will never welcome your new self. While that's understandable, don't let them hold you, to your past. It's very unfair and unkind. When they publish your past records, give them your current report card.</p>
<p><strong>You were not born ashamed. If they can shame you, they can control you. Shame masks your identity because once you forget who you are, you will malfunction. Once you forget whose you are, you will malfunction.</strong></p>
<p>Christ has redeemed you from sin.</p>
<p>Have you ever encountered people who were unable to forgive you for your past mistakes or bad behaviour? How did you handle this? Feel free to share in the comment section. I'd love to learn from you.</p>`
    },
    {
      id: '2',
      slug: 'healing-from-the-past',
      title: 'Healing From The Past',
      subtitle: 'Am I willing to let go?',
      excerpt: "I recently embarked on a trip, and it brought back a lot of memories—some good and some not so good. At times, you don't understand certain feelings until something triggers them...",
      category: 'HEALING',
      date: 'May 29, 2024',
      readTime: '5 min read',
      image: '/images/healing-from-past.jpg',
      published: true,
      content: `<p>I recently embarked on a trip, and it brought back a lot of memories—some good and some not so good. At times, you don't understand certain feelings until something triggers them. Despite the not-so-good memories, I realized I can't avoid places or activities that bring them up. I shouldn't let past pains or hurts prevent me from living my life or doing what I need to do. What's necessary is for me to deal with those memories.</p>
<p>Those memories stem from pain, hurt, and disappointment. What I've come to realize is that we all have something to heal from. When people talk about healing, some think it means something significant must have happened for someone to need healing. However, every single form of pain, hurt, betrayal, or disappointment requires healing.</p>
<p>Often, we carry baggage from past hurts, pain, or disappointments through the years and seasons of our lives, which inadvertently limits our growth and mental wellness.</p>
<p><em>The Bible says in Matthew 11:28–30 (NIV): "Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls. My yoke is easy, and my burden is light."</em></p>
<div class="section-break">&#10022;</div>
<p>It's God's will for us to heal. We need to heal. Prioritize your healing journey; it's very important for our growth and mental wellness. It also reflects on our relationships with the people around us. Some of us have been hurt by close friends or relatives, leading us to distance or isolate ourselves from others. In the end, you are not helping yourself.</p>
<p>What does isolation do to you? The devil's agenda is to cut you off from your environment so that his plans and purposes can prevail in your life. You might be asking yourself if it's possible to be free from these things. It is indeed possible if you make a decision in your heart and ask God for guidance.</p>
<p><em>The Bible says in Jeremiah 33:3 (NIV): "Call to me, and I will answer you and tell you great and unsearchable things you do not know."</em></p>
<p>I pray for anyone reading this whose heart is heavy and filled with pain that our God and Father will touch you and grant you comfort and peace that only He can provide. Father God, please heal their bodies, mend their hearts, and restore their spirits. Surround them with your presence, and let them feel your loving embrace.</p>`
    },
    {
      id: '5',
      slug: 'in-everything',
      title: 'In Everything',
      subtitle: 'Praise God!',
      excerpt: "Are you tired? Praise God. Are you weary? Praise God. Are you heartbroken? Praise God! Are you frustrated? Praise God! Are you in the middle of a storm? Praise God!...",
      category: 'PRAISE',
      date: 'July 19, 2024',
      readTime: '7 min read',
      image: '/images/in-everything.jpg',
      published: true,
      content: `<p>Are you tired? Praise God.</p>
<p>Are you weary? Praise God.</p>
<p>Are you heartbroken? Praise God!</p>
<p>Are you frustrated? Praise God!</p>
<p>Are you in the middle of a storm? Praise God!</p>
<p>Are you stuck in one place? Praise God!</p>
<p>Do you feel like nothing positive is happening in your life? Praise God?</p>
<p>Do you think your prayers have not being answered? Praise God!</p>
<p><em>1 Thessalonians 5:18 (AMPC)</em></p>
<blockquote>Thank [God] in everything [no matter what the circumstances may be, be thankful and give thanks], for this is the will of God for you [who are] in Christ Jesus [the Revealer and Mediator of that will].</blockquote>
<div class="section-break">&#10022;</div>
<p>God has a plan and wants to open doors for you. These doors are already open. The challenge lies in recognizing these doors and walking through them. He opened a door for Rahab, and she became an ancestor of Jesus. He opened a door for Joseph, and he became prime minister of Egypt in a land where he was a stranger.</p>
<p>Many believers live a Christian life without entering the doors that God has opened for them. Kenneth E. Hagin once said that for 12 years he pastored, and God told him, "I didn't tell you to pastor." This principle applies not just to ministry but also to the marketplace.</p>
<p><em>Luke 12:22-32 MSG</em></p>
<blockquote>"What I'm trying to do here is get you to relax, not be so preoccupied with getting so you can respond to God's giving. People who don't know God and the way he works fuss over these things, but you know both God and how he works. Steep yourself in God-reality, God-initiative, God-provisions."</blockquote>
<div class="section-break">&#10022;</div>
<p>The mistake is that we are trying to 'get' while God is trying to 'give', but what He wants to give is not what we are trying to get. We are not aligning our prayers with His desires. It's about entering into what God has in store for you.</p>
<p><em>Romans 5:2 MSG</em></p>
<blockquote>We throw open our doors to God and discover at the same moment that he has already thrown open his door to us. We find ourselves standing where we always hoped we might stand—out in the wide open spaces of God's grace and glory, standing tall and shouting our praise.</blockquote>`
    },
    {
      id: '3',
      slug: 'soaring-on-the-wings-of-faith',
      title: 'Soaring on the Wings of Faith',
      subtitle: 'Happy Birthday Olabisi!!!',
      excerpt: "It's been a while. A long while. I think I've been off for about three months now, and honestly, I'm just glad to be here again...",
      category: 'BECOMING',
      date: 'February 22, 2025',
      readTime: '6 min read',
      image: '/images/olabisi-blue-silk.jpg',
      published: true,
      content: `<p>It's been a while. A long while. I think I've been off for about three months now, and honestly, I'm just glad to be here again. I'm praying for the strength to keep showing up, to keep writing, to keep sharing. I really want to be intentional about putting things out here more often, and I just want to say a huge thank you to everyone who has stuck around.</p>
<p>But here we are. And today? It's my birthday!!!</p>
<p>I am so, so grateful to be alive. I don't take it for granted one bit. Because just last week, I was on a sick bed. If I'm being honest, the devil has really been toying with my health in recent times, but I thank God because I know healing is already part of my redemptive package.</p>
<div class="section-break">&#10022;</div>
<p>Last week was tough. Even the doctors were shaken. I remember walking into the hospital, doing some tests, and when the results came out, the doctor just stared at me in shock. He couldn't understand how I was still standing, still talking. He kept saying, "You shouldn't even be conscious right now."</p>
<p>Now, here I am, writing this. That's a miracle in itself.</p>
<blockquote>"But those who wait on the Lord shall renew their strength; they shall mount up with wings like eagles, they shall run and not be weary, they shall walk and not faint." (Isaiah 40:31)</blockquote>
<p>This year, I will not be weary. My strength is renewed daily. I walk in divine health. I run my race with grace and ease. The wind of the Spirit carries me forward, and there is no stopping me. I am soaring on the wings of faith.</p>`
    }
  ];

  const defaultCategories = [
    'All',
    'On Being Found',
    'Faith',
    'Becoming',
    'Healing',
    'Praise'
  ];

  // Simulated traffic records across Jan - May 2026 to make charts stunningly populated
  const simTraffic: any[] = [];
  const baseViewsCount = 0;
  const currentYear = new Date().getFullYear();
  
  // Seed traffic log (Skipped simulation loop to start analytics from zero)

  const defaultSubscribers = [
    { id: 'sub-1', email: 'joyce.o@space.com', subscribedAt: '2026-02-12T14:22:00Z', status: 'active' },
    { id: 'sub-2', email: 'ebenezer@faithmail.net', subscribedAt: '2026-03-05T09:15:00Z', status: 'active' },
    { id: 'sub-3', email: 'ade.david@churchlink.org', subscribedAt: '2026-04-18T18:40:00Z', status: 'active' },
    { id: 'sub-4', email: 'gabbie.rails@gmail.com', subscribedAt: '2026-05-01T21:05:00Z', status: 'active' }
  ];

  const defaultDb = {
    posts: defaultPosts,
    categories: defaultCategories,
    subscribers: defaultSubscribers,
    comments: [
      { id: 'comm-1', postId: '4', name: 'Ayomide', text: ' Surrender is indeed an active, strategic posture. Thank you for this truth Olabisi! So timely.', date: '2026-05-24T00:05:00Z' },
      { id: 'comm-2', postId: '4', name: 'Grace F.', text: 'I felt this deep in my bones. "Surrender is active." Wow.', date: '2026-05-24T00:08:00Z' }
    ],
    likes: {
      '4': { postId: '4', count: 48, likedBy: [] },
      '1': { postId: '1', count: 32, likedBy: [] },
      '2': { postId: '2', count: 18, likedBy: [] },
      '5': { postId: '5', count: 25, likedBy: [] },
      '3': { postId: '3', count: 64, likedBy: [] }
    },
    analytics: {
      siteViews: baseViewsCount,
      viewsLog: simTraffic
    },
    campaigns: []
  };

  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultDb, null, 2), 'utf-8');
    console.log('Seeded database at ' + DB_PATH);
  } else {
    // Validate if structure has all fields, merge defaults if missing
    try {
      const data = fs.readFileSync(DB_PATH, 'utf-8');
      const parsed = JSON.parse(data);
      let dirty = false;
      const keys = ['posts', 'categories', 'subscribers', 'comments', 'likes', 'analytics', 'campaigns'];
      keys.forEach(k => {
        if (!parsed[k]) {
          parsed[k] = defaultDb[k as keyof typeof defaultDb];
          dirty = true;
        }
      });
      if (dirty) {
        fs.writeFileSync(DB_PATH, JSON.stringify(parsed, null, 2), 'utf-8');
      }
    } catch (e) {
      console.error('Error healing database, overwriting with fresh seed...', e);
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultDb, null, 2), 'utf-8');
    }
  }
}

initDatabase();

// Load DB helper
function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to read db file, returning empty structure', e);
    return { posts: [], categories: [], subscribers: [], comments: [], likes: {}, analytics: { siteViews: 0, viewsLog: [] } };
  }
}

function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed to write db file', e);
  }
}

// Resend Email Helper
async function shootResendEmail(post: any, subscribersEmails: string[]) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === 'MY_RESEND_API_KEY') {
    console.log('\n========================================');
    console.log('📬 [MOCK RESEND EMAIL publication ALERT]');
    console.log('ApiKey NOT set or left as default.');
    console.log(`Alerting ${subscribersEmails.length} active subscribers:`);
    console.log(`To: ${subscribersEmails.join(', ')}`);
    console.log(`Subject: ✨ New Letter: "${post.title}" - Olabisi's Space`);
    console.log('Excerpt: ' + post.excerpt);
    console.log('========================================\n');
    return { success: true, message: 'Mock sent successfully' };
  }

  // Create gorgeous semantic HTML email representing Olabisi's elegant Space look
  const htmlContent = `
    <div style="font-family: 'Georgia', serif; background-color: #FBF7F0; color: #3D2B1F; padding: 40px 20px; max-width: 600px; margin: 0 auto; border: 1px solid #D9C3A5;">
      <div style="text-align: center; border-bottom: 2px solid #3D2B1F; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="font-size: 26px; margin: 0; font-weight: normal; letter-spacing: 0.05em; color: #3D2B1F;">Olabisi's Space</h1>
        <p style="font-family: 'Inter', sans-serif; font-size: 10px; letter-spacing: 0.15em; color: #C9A96E; margin: 5px 0 0; text-transform: uppercase;">Thoughts, Faith, and Letters of Becoming</p>
      </div>

      <div style="padding: 0 10px;">
        <p style="font-family: 'Inter', sans-serif; font-size: 11px; text-transform: uppercase; color: #8B7355; margin: 0; letter-spacing: 0.1em;">${post.category}</p>
        <h2 style="font-size: 24px; margin: 10px 0 5px; font-weight: normal; color: #3D2B1F; line-height: 1.25;">${post.title}</h2>
        <h3 style="font-size: 16px; margin: 0 0 20px; font-weight: normal; font-style: italic; color: #8B7355; line-height: 1.4;">${post.subtitle || ''}</h3>

        <div style="width: 40px; height: 1px; background-color: #C9A96E; margin-bottom: 20px;"></div>

        <p style="font-size: 15px; line-height: 1.6; color: #5C4A3A; margin-bottom: 30px;">
          ${post.excerpt}
        </p>

        <div style="text-align: center; margin: 35px 0 25px;">
          <a href="${process.env.APP_URL || 'https://olabisi.space'}/writing/${post.slug}" 
             style="background-color: #3D2B1F; color: #FBF7F0; padding: 14px 28px; text-decoration: none; font-size: 12px; font-family: 'Inter', sans-serif; letter-spacing: 0.1em; border-radius: 2px; display: inline-block; font-weight: 500;">
            READ THE ENTIRE LETTER
          </a>
        </div>
      </div>

      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid rgba(139,115,85,0.15); text-align: center; font-size: 11px; font-family: 'Inter', sans-serif; color: #8B7355; line-height: 1.5;">
        <p style="margin: 0 0 10px;">You are receiving this because you subscribed to letters from Olabisi's Space.</p>
        <p style="margin: 0;">
          <a href="${process.env.APP_URL || 'https://olabisi.space'}/unsubscribe" style="color: #3D2B1F; text-decoration: underline;">Unsubscribe</a> 
          &bull; 
          <a href="${process.env.APP_URL || 'https://olabisi.space'}" style="color: #3D2B1F; text-decoration: underline;">Visit Website</a>
        </p>
      </div>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        from: "Olabisi's Space <letters@news.olabisi.space>",
        to: subscribersEmails,
        subject: `✨ New Letter: "${post.title}"`,
        html: htmlContent
      })
    });

    const body = await response.json();
    console.log('Resend Email dispatched response:', body);
    return { success: response.ok, message: response.ok ? 'Email sent' : 'Email failed', body };
  } catch (error) {
    console.error('Failed to trigger email alert in Resend API', error);
    return { success: false, message: 'Fatal send failed' };
  }
}

// Express middlewares
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serving uploaded images from public folder
const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// API: Track visitor views
app.post('/api/analytics/track', (req, res) => {
  const { page } = req.body;
  const db = readDB();
  
  const visitorIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
  const geoCountry = req.headers['x-appengine-country'] || req.headers['cf-ipcountry'] || 'NG';
  const geoCity = req.headers['x-appengine-city'] || 'Lagos';
  const userAgent = req.headers['user-agent'] || 'Browser';

  db.analytics.siteViews += 1;
  db.analytics.viewsLog.push({
    timestamp: new Date().toISOString(),
    page,
    ip: visitorIp,
    userAgent,
    country: geoCountry,
    city: geoCity
  });

  writeDB(db);
  res.json({ success: true });
});

// API: Get analytics charts & bento boxes
app.get('/api/analytics', (req, res) => {
  const db = readDB();
  const logs = db.analytics.viewsLog || [];
  const currentMonthIdx = new Date().getMonth();
  
  // Aggregate views per month (6 months sliding window)
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyAggs: Record<string, number> = {};
  
  // Seed basic numbers for continuous charts (set to zero, no faking)
  for (let m = 0; m <= currentMonthIdx; m++) {
    monthlyAggs[monthNames[m]] = 0;
  }

  logs.forEach((log: any) => {
    try {
      const date = new Date(log.timestamp);
      const name = monthNames[date.getMonth()];
      if (monthlyAggs[name] !== undefined) {
        monthlyAggs[name] += 1;
      } else {
        monthlyAggs[name] = 1;
      }
    } catch {}
  });

  const viewsByMonth = Object.keys(monthlyAggs).map(k => ({
    label: k,
    views: monthlyAggs[k]
  }));

  // Aggregate stats per post
  const viewCountByPage: Record<string, number> = {};
  logs.forEach((log: any) => {
    if (log.page && log.page.includes('/writing/')) {
      const slug = log.page.replace('/writing/', '');
      viewCountByPage[slug] = (viewCountByPage[slug] || 0) + 1;
    }
  });

  // Fetch top blog posts (no random/seeding addition, just raw view tracking count)
  const topPosts = db.posts.map((post: any) => {
    const rawCount = viewCountByPage[post.slug] || 0;
    return {
      title: post.title,
      views: rawCount
    };
  }).sort((a: any, b: any) => b.views - a.views).slice(0, 4);

  // Geographic distribution
  const countriesDist: Record<string, number> = {};
  logs.forEach((log: any) => {
    const c = log.country || 'NG';
    countriesDist[c] = (countriesDist[c] || 0) + 1;
  });

  const geoData = Object.keys(countriesDist).map(k => ({
    country: k,
    count: countriesDist[k]
  })).sort((a,b) => b.count - a.count);

  res.json({
    siteViews: db.analytics.siteViews,
    viewsByMonth,
    topPosts,
    geoData,
    trafficLog: logs.slice(-10) // last 10 visits for monitoring
  });
});

// API: Get categories
app.get('/api/categories', (req, res) => {
  const db = readDB();
  res.json(db.categories || []);
});

// API: Create custom categories
app.post('/api/categories', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'Category name is required.' });
  
  const db = readDB();
  const categoryFormatted = name.trim();
  
  if (db.categories.map((c: string) => c.toLowerCase()).includes(categoryFormatted.toLowerCase())) {
    return res.status(400).json({ success: false, message: 'Category already exists.' });
  }

  db.categories.push(categoryFormatted);
  writeDB(db);
  res.json({ success: true, categories: db.categories });
});

// API: Get posts
app.get('/api/posts', (req, res) => {
  const db = readDB();
  res.json(db.posts);
});

// API: Create or edit essay post
app.post('/api/posts', async (req, res) => {
  const db = readDB();
  const { id, title, subtitle, content, category, published, excerpt, image, readTime } = req.body;

  if (!title || !content) {
    return res.status(400).json({ success: false, message: 'Title and content are required.' });
  }

  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');

  let finalImage = image || '/images/olabisi-blue-silk.jpg';

  // If a base64 image string is uploaded, write it to public disk
  if (image && image.startsWith('data:image')) {
    try {
      const match = image.match(/^data:image\/(\w+);base64,/);
      const ext = match ? match[1] : 'jpg';
      const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
      const filename = `essay-${slug}-${Date.now()}.${ext}`;
      fs.writeFileSync(path.join(uploadsDir, filename), base64Data, 'base64');
      finalImage = `/uploads/${filename}`;
    } catch (e) {
      console.error('Failed to parse uploaded image base64, leaving placeholder', e);
    }
  }

  const words = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
  const calculatedReadTime = readTime || `${Math.max(1, Math.ceil(words / 200))} min read`;

  let updatedPost: any = null;
  let didTransitionToPublished = false;

  if (id) {
    const postIdx = db.posts.findIndex((p: any) => p.id === String(id));
    if (postIdx > -1) {
      const existing = db.posts[postIdx];
      // Check if transitioning from Draft to Published
      if (published === true && !existing.published) {
        didTransitionToPublished = true;
      }
      
      db.posts[postIdx] = {
        ...existing,
        title,
        subtitle,
        slug,
        category: category || 'FAITH',
        content,
        excerpt: excerpt || content.replace(/<[^>]*>/g, '').substring(0, 160) + '...',
        published: !!published,
        image: finalImage,
        readTime: calculatedReadTime,
        date: existing.date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      };
      updatedPost = db.posts[postIdx];
    } else {
      return res.status(404).json({ success: false, message: 'Post to update not found.' });
    }
  } else {
    // Creating fresh new post
    updatedPost = {
      id: crypto.randomUUID(),
      title,
      subtitle,
      slug,
      category: category || 'FAITH',
      content,
      excerpt: excerpt || content.replace(/<[^>]*>/g, '').substring(0, 160) + '...',
      published: !!published,
      image: finalImage,
      readTime: calculatedReadTime,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };
    if (published) {
      didTransitionToPublished = true;
    }
    db.posts.unshift(updatedPost);
  }

  writeDB(db);

  // If a post transitions to published status, trigger the automated newsletter dispatch
  if (didTransitionToPublished) {
    const activeSubEmails = db.subscribers
      .filter((s: any) => s.status === 'active')
      .map((s: any) => s.email);

    if (activeSubEmails.length > 0) {
      // Execute alert trigger in background
      shootResendEmail(updatedPost, activeSubEmails).then(result => {
        console.log(`Automatic publication alert output for post "${title}":`, result);
      });
    }
  }

  res.json({ success: true, post: updatedPost });
});

// API: Delete essay post
app.delete('/api/posts/:id', (req, res) => {
  const db = readDB();
  const idQuery = String(req.params.id);
  const filterList = db.posts.filter((p: any) => p.id !== idQuery);
  
  if (filterList.length === db.posts.length) {
    return res.status(404).json({ success: false, message: 'Post not found.' });
  }

  db.posts = filterList;
  writeDB(db);
  res.json({ success: true, message: 'Post deleted successfully.' });
});

// API: Subscribers list
app.get('/api/subscribers', (req, res) => {
  const db = readDB();
  res.json(db.subscribers || []);
});

// API: Send bulk custom email to all active subscribers
app.post('/api/campaigns/send', async (req, res) => {
  const { subject, content } = req.body;
  if (!subject || !content) {
    return res.status(400).json({ success: false, message: 'Subject and content are required.' });
  }

  const db = readDB();
  const activeSubs = (db.subscribers || []).filter((s: any) => s.status === 'active');
  const recipientEmails = activeSubs.map((s: any) => s.email);

  if (recipientEmails.length === 0) {
    return res.status(400).json({ success: false, message: 'No active subscribers found.' });
  }

  // Design of the elegant bulk email matching Olabisi's branding
  const htmlContent = `
    <div style="font-family: 'Georgia', serif; background-color: #FBF7F0; color: #3D2B1F; padding: 40px 20px; max-width: 600px; margin: 0 auto; border: 1px solid #D9C3A5;">
      <div style="text-align: center; border-bottom: 2px solid #3D2B1F; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="font-size: 26px; margin: 0; font-weight: normal; letter-spacing: 0.05em; color: #3D2B1F;">Olabisi's Space</h1>
        <p style="font-family: 'Inter', sans-serif; font-size: 10px; letter-spacing: 0.15em; color: #C9A96E; margin: 5px 0 0; text-transform: uppercase;">Thoughts, Faith, and Letters of Becoming</p>
      </div>

      <div style="padding: 0 10px;">
        <h2 style="font-size: 22px; margin: 10px 0 20px; font-weight: normal; color: #3D2B1F; line-height: 1.3;">${subject}</h2>
        <div style="width: 40px; height: 1px; background-color: #C9A96E; margin-bottom: 25px;"></div>
        <div style="font-size: 15px; line-height: 1.6; color: #5C4A3A;">
          ${content}
        </div>
      </div>

      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid rgba(139,115,85,0.15); text-align: center; font-size: 11px; font-family: 'Inter', sans-serif; color: #8B7355; line-height: 1.5;">
        <p style="margin: 0 0 10px;">You are receiving this because you subscribed to letters from Olabisi's Space.</p>
        <p style="margin: 0;">
          <a href="${process.env.APP_URL || 'https://olabisi.space'}/unsubscribe" style="color: #3D2B1F; text-decoration: underline;">Unsubscribe</a> 
          &bull; 
          <a href="${process.env.APP_URL || 'https://olabisi.space'}" style="color: #3D2B1F; text-decoration: underline;">Visit Website</a>
        </p>
      </div>
    </div>
  `;

  const apiKey = process.env.RESEND_API_KEY;
  let sentStatus = 'sent';
  let isMock = false;

  if (!apiKey || apiKey === 'MY_RESEND_API_KEY') {
    isMock = true;
    console.log('\n========================================');
    console.log('📬 [MOCK RESEND BULK EMAIL ALERT]');
    console.log(`Sending to ${recipientEmails.length} subscribers:`);
    console.log(`Subject: ${subject}`);
    console.log('========================================\n');
  } else {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          from: "Olabisi's Space <letters@news.olabisi.space>",
          to: recipientEmails,
          subject: subject,
          html: htmlContent
        })
      });

      if (!response.ok) {
        sentStatus = 'failed';
        console.error('Failed to dispatch via Resend:', await response.text());
      }
    } catch (e) {
      sentStatus = 'failed';
      console.error('Failed calling Resend API directly for bulk custom email:', e);
    }
  }

  // Store campaign log in db
  if (!db.campaigns) {
    db.campaigns = [];
  }

  const campaign = {
    id: crypto.randomUUID(),
    subject,
    content,
    sentAt: new Date().toISOString(),
    recipientCount: recipientEmails.length,
    status: sentStatus,
    isMock
  };

  db.campaigns.unshift(campaign);
  writeDB(db);

  if (sentStatus === 'failed') {
    return res.status(500).json({ success: false, message: 'Failed to send bulk email via Resend API.', campaign });
  }

  res.json({
    success: true,
    message: isMock 
      ? `Simulated sending bulk email to ${recipientEmails.length} active readers successfully. (API Key not set)` 
      : `Successfully sent bulk email to ${recipientEmails.length} active readers via Resend API.`,
    campaign
  });
});

// API: List campaigns
app.get('/api/campaigns', (req, res) => {
  const db = readDB();
  res.json(db.campaigns || []);
});

// API: Add subscriber (Newsletter Sign Up)
app.post('/api/subscribers', (req, res) => {
  const { email } = req.body;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }

  const db = readDB();
  const normalizedEmail = email.trim().toLowerCase();
  
  const existingSub = db.subscribers.find((s: any) => s.email.toLowerCase() === normalizedEmail);

  if (existingSub) {
    if (existingSub.status === 'active') {
      return res.status(400).json({ success: false, message: 'This email is already subscribed.' });
    } else {
      existingSub.status = 'active';
      existingSub.subscribedAt = new Date().toISOString();
      writeDB(db);
      return res.json({ success: true, message: 'Welcome back! You are re-subscribed.' });
    }
  }

  const newSub = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    subscribedAt: new Date().toISOString(),
    status: 'active'
  };

  db.subscribers.push(newSub);
  writeDB(db);
  res.json({ success: true, message: 'Welcome! You are subscribed to Olabisi\'s newsletter.' });
});

// API: CSV Subscribers Upload (Bulk add old subscribers)
app.post('/api/subscribers/upload', (req, res) => {
  const { csvData } = req.body;
  if (!csvData || typeof csvData !== 'string') {
    return res.status(400).json({ success: false, message: 'No CSV data provided' });
  }

  const db = readDB();
  const lines = csvData.split(/\r?\n/);
  let addedCount = 0;
  let skippedCount = 0;
  const processedEmails = new Set<string>();

  lines.forEach(line => {
    if (!line.trim()) return;

    // Generously parse standard format and fallback formats
    const matches = line.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
    let emailsFound: string[] = [];
    
    if (matches && matches.length > 0) {
      emailsFound = [...matches];
    } else {
      // Fallback: Split by common delimiters and capture valid email tokens
      const tokens = line.split(/[\s,;"'\t]+/);
      tokens.forEach(token => {
        const cleanToken = token.replace(/[<>()[\]{}"]/g, '').trim();
        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(cleanToken)) {
          emailsFound.push(cleanToken);
        }
      });
    }

    emailsFound.forEach(emailStr => {
      const cleanEmail = emailStr.trim().toLowerCase();
      if (!cleanEmail || processedEmails.has(cleanEmail)) return;
      processedEmails.add(cleanEmail);
      
      const exists = db.subscribers.find((s: any) => s.email.toLowerCase() === cleanEmail);
      if (!exists) {
        db.subscribers.push({
          id: crypto.randomUUID(),
          email: cleanEmail,
          subscribedAt: new Date().toISOString(),
          status: 'active'
        });
        addedCount += 1;
      } else {
        if (exists.status !== 'active') {
          exists.status = 'active';
          addedCount += 1;
        } else {
          skippedCount += 1;
        }
      }
    });
  });

  if (addedCount > 0) {
    writeDB(db);
  }

  res.json({
    success: true,
    added: addedCount,
    skipped: skippedCount,
    message: `Successfully imported ${addedCount} subscribers (${skippedCount} duplicates skipped).`
  });
});

// API: Engagement Comments
app.get('/api/posts/:postId/comments', (req, res) => {
  const db = readDB();
  const list = db.comments
    .filter((c: any) => c.postId === String(req.params.postId))
    .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
  res.json(list);
});

app.post('/api/posts/:postId/comments', (req, res) => {
  const { name, text } = req.body;
  const postId = String(req.params.postId);

  if (!text || text.trim() === '') {
    return res.status(400).json({ success: false, message: 'Comment text is required' });
  }

  const db = readDB();
  const comment = {
    id: crypto.randomUUID(),
    postId,
    name: name?.trim() || 'Anonymous',
    text: text.trim(),
    date: new Date().toISOString()
  };

  db.comments.push(comment);
  writeDB(db);
  res.json(comment);
});

// API: Engagement Likes
app.get('/api/posts/:postId/likes', (req, res) => {
  const db = readDB();
  const postLikes = db.likes[String(req.params.postId)];
  res.json({ count: postLikes?.count || 0 });
});

app.post('/api/posts/:postId/likes', (req, res) => {
  const { sessionId } = req.body;
  const postId = String(req.params.postId);

  if (!sessionId) {
    return res.status(400).json({ success: false, message: 'Session ID is required' });
  }

  const db = readDB();
  if (!db.likes[postId]) {
    db.likes[postId] = { postId, count: 0, likedBy: [] };
  }

  const entry = db.likes[postId];
  const likedByArr = entry.likedBy || [];
  const likedIndex = likedByArr.indexOf(sessionId);

  let liked = false;
  if (likedIndex > -1) {
    likedByArr.splice(likedIndex, 1);
    entry.count = Math.max(0, entry.count - 1);
  } else {
    likedByArr.push(sessionId);
    entry.count += 1;
    liked = true;
  }

  entry.likedBy = likedByArr;
  writeDB(db);
  res.json({ liked, count: entry.count });
});

// Vite Server Config for hot reloading/static routing
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    // Integrate Vite development server middleware
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n==================================================`);
    console.log(`🚀 Olabisi Space CMS Server running on port ${PORT}`);
    console.log(`👉 http://localhost:${PORT}`);
    console.log(`🔒 Mode: ${process.env.NODE_ENV || 'development'}`);
    console.log(`==================================================\n`);
  });
}

startServer();
