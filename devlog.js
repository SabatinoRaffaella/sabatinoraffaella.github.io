const devlogs=
[
  {
    "date": "16-12-2026",
    "tag": "TO-DO",
    "title": "TO-DO List",
    "note": 
	`
		Finire Checkout, Controllare recupero del grafico dei prezzi e Controllare Log quando boottleneck si verifica.
	`
  },
  {
    "date": "03-12-2026",
    "tag": "Rust / Perf",
    "title": "Rust vs Flutter on heavy dictionary searchato",
    "note": 
	`
	  I've destroyed a bunch of token to test Wasm on massive dict. lookups. Result: success?.
	`
  },
  {
	"date": "04-12-2026",
    "tag": "CSS",
    "title": "Folder-ception feat Gemini pure 100%water wasted and CSS",
    "note": `I've scroccato (not funny use) of Gemini to make a folder-ception sorry I'm a disappointment. 
             Also relearned Css Yey :D`
  },
  {
    "date": "07-12-2026",
    "tag": "CSSx2",
    "title": "Trying to Remember...",
    "note": `
			Today I didn't feel too well so I tried to go back in time.<br>
			Because I wanted to try and remember how basic Web Dev Suite worked (Html, Css, Javascript)<br>
			Dunno if I failed everytime I pop Gemini back up to check on stuff I feel shame<br>
			Anyway this kinda helped me recall Ereditary Css rules, dunno about Javascript.<br>
			<br>
			Javascript mostly feels a bit of mixed bag when trying to review stuff: <br>
			.getElementById() is straightforward;<br>
	        .element.classList.contains() is very helpful when you need to manipulate classes <br>
			but I always forget about it somewhat.<br>
			Iterating on a list was weird since I didn't remember how for worked for(Item item of Item_list)<br>
			<br>
			Css Knowledge is still going strong even if I'm mostly avoiding setting custom rules for colors, fonts, etc...<br>
	`
  },
  {
    "date": "09-12-2026",
    "tag": "Search FIX? & Added Listing to App",
    "title": "Stuff Fixed & Wishlist&Checkout Concerns",
    "note": `
			Today I decided to ""Fix"" the substitution Codex did when showing search results;<br>
			Thing was corrected fine without adding too much to the codebase so maybe it's fine???<br>
			Honestly I don't really trust this thinga too much but the Flutter code seems fine when reading it.<br>
			I also added for user the ability to add Listing they appear in the same spot as the button to add them.<br>
			<br>
			I'm still scratching my head for the Wishlist main screen because I would like to have the cards displayed <br>
			with maybe the most favorable price I can find? I dunno the main appeal of a Wishlist is that you DESIRE the item in it <br>
			
			That's why I'm left thinking because I need to think about Price Retrieval (when is the right time to do it).<br>
			<br>
			Last feature I need before publishing the new version is Checkout which I fear alot even with Stripe guaranteeing 
			me that stuff can't go too horribly wrong <*-*>
	`
  },
  {
    "date": "16-12-2026",
    "tag": "Wishlist History Graphs were fixed",
    "title": "Wishlist pushed on 14 December",
    "note": `
			So yeah I pushed Wishlist after reading my Mockups with everything clear and fully explained with the full  use flow described and what's to do.<br>
			The dumb Copypaster managed to mess up Price History loading but fixed it in no time. <br>
			Issue now is: I wanted to diagnose where and how I can fix the bottleneck the Wishlist added? <br>
			My only running hyphotesis is that it added extra pressure on image loader, which seems to only happen when <br>
			Nothing is cached I guess?<br>
			<br>
			All of this situation is weird because there shouldn't be too many Race Conditions since I'm delaying loading stuff already.<br>
			While also this happing intermittently so just once a day for reference at random times after not logging for too long. <br>
			<br>
			I've tried out !*DA NEW AND IMPROVED COPY PASTER ASTROGICAL THINGA MAGIC THINGA*! <br>
			and it performed like every other one on the task of finding the issue BRUH, we added logging as a desperate move <br>
			<br>
			<img width="200px" height="200" src="memes/what's_going_on.jpeg"><img width="200px" height="200" src="memes/I_can't_take_it_anymore.jpeg">
			<br>
			To try and find out what's going on. <br>
			Hopefully site being down is the reason I can't nab price history pvetty please, why does it need to break stuff that works?.
			
	`
  },
  {
    "date": "17-12-2026",
    "tag": "Hope",
    "title": "Da Finishinng Hope",
    "note": `
			I just want to be done with this crappy app honestly I really disliked working on it using the *Fancy Copypaster* but alas it's done now.<br>
			Can't really go back now, today is the day I'll finalize Checkout <br>
			<br>
			I don't really like working with Codex because everything it does is just mediocre at best even with the best intentions and clear indications given. <br>
			I also have a constant feeling of detachment, I don't own the Codebase and I don't wanna pretend I do <br>
			<br>
			The Only thing I could do to regain a bit of control back was adding some pixel arts I made, I can't wait to go back to coding properly <br>
			I don't care what people say about this THINGA* being faster while not checking/reviewing their own codebase and accepting subpar output. <br>
			While also delegating to it bug reports like I asked someone something about it and the best you can seriously do to give indications or clues <br>
			about how it works is making the scrap machine generate a .md???? where the machine confirms what I said Seriously what in the heck???? <br>
			<br>	
			Sorry I know that dumping my thoughts online on an amateur "blog like Portfolio" isn't something anyone does, but I really wanted to dump my thoughts somewhere.
	`
  }
  
]
