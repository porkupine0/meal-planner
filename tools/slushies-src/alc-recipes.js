// Writer ALC's recipe definitions; build-alc.js turns them into alc.json. Amounts are fl oz in the vessel.
'use strict';
module.exports = (add, { sp, lq, SYR, AGAVE }) => {

// ---------- Kid-twin classics ----------
add({ id: 'new-a3ac7f9430', n: 'Frozen Margarita', tw: 'No-Rita Lime Slush', pour: 6, t: 60, h: 20,
  de: 'Blanco tequila, Cointreau and plenty of fresh lime: the classic frozen margarita, bright and not too sweet.',
  items: [
    sp(18, 'tequila', 40, 'blanco tequila', 'blanco tequila, 80-proof'),
    sp(6, 'cointreau', 40, 'Cointreau', 'Cointreau (orange liqueur), 80-proof'),
    lq(12, 'lime juice', 'lime juice', 'fresh lime juice (about 12 limes)'),
    lq(18, 'agave syrup', 'agave syrup', AGAVE(18)),
    lq(40, 'water', 'water', 'cold water'),
    'Optional garnish: lime wheels and coarse salt for the rims',
  ],
  prep: [
    'Make the agave syrup: whisk the agave nectar with the warm water until smooth, then chill it until cold.',
    'Juice the limes and strain out the seeds and pulp.',
    'Stir the tequila, Cointreau, lime juice, agave syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'For salted rims, run a lime wedge around each glass and dip it in coarse salt before filling. Add a lime wheel (optional).',
});

add({ id: 'new-fa1e3fb645', n: 'Frozen Strawberry Daiquiri', tw: 'Strawberry Lime Slush', pour: 8, t: 60, h: 20,
  de: 'Ripe strawberries, white rum and fresh lime, blended smooth and frozen to a soft, spoonable slush.',
  items: [
    sp(18, 'white rum', 40, 'white rum', 'white rum, 80-proof'),
    lq(40, 'strawberry puree', 'strawberry purée', 'strawberry purée (about 2 1/2 lb fresh or thawed frozen strawberries, hulled, blended and strained)'),
    lq(10, 'lime juice', 'lime juice', 'fresh lime juice (about 10 limes)'),
    lq(21, 'simple syrup', 'simple syrup', SYR(21)),
    lq(5, 'water', 'water', 'cold water'),
    'Optional garnish: lime wheels and whole strawberries',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Blend the strawberries until completely smooth, press through a fine strainer to remove the seeds, and measure 5 cups.',
    'Stir the purée, rum, lime juice, syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with a lime wheel or a strawberry on the rim (optional).',
});

add({ id: 'new-e84f419ef1', n: 'Frozen Piña Colada', tw: 'Virgin Piña Colada Slush', pour: 8, t: 45, h: 15,
  de: 'Pineapple, cream of coconut and white rum: the creamy beach-bar classic, straight from the machine.',
  notes: 'Contains coconut.',
  items: [
    sp(16, 'white rum', 40, 'white rum', 'white rum, 80-proof'),
    lq(18, 'cream of coconut', 'cream of coconut', 'cream of coconut, such as Coco López (stir the can well before measuring)'),
    lq(54, 'pineapple juice', 'pineapple juice', 'unsweetened pineapple juice, chilled'),
    lq(4, 'lime juice', 'lime juice', 'fresh lime juice (about 4 limes)'),
    'Optional garnish: pineapple wedges and maraschino cherries',
  ],
  prep: [
    'Stir the cream of coconut in its can until smooth (it separates as it sits), then measure.',
    'Whisk the cream of coconut with about 2 cups of the pineapple juice until no lumps remain, then whisk in the rest of the juice, the rum and the lime juice. Chill until cold.',
  ],
  garnish: 'Garnish with a pineapple wedge and a cherry (optional).',
});

add({ id: 'new-714ded800c', n: 'Frozen Mojito', tw: 'Mint Limeade Slush', pour: 8, t: 75, h: 25,
  de: 'Fresh mint, lime and white rum, frozen into a cool, green slush with a splash of soda on top.',
  items: [
    sp(18, 'white rum', 40, 'white rum', 'white rum, 80-proof'),
    lq(14, 'lime juice', 'lime juice', 'fresh lime juice (about 14 limes)'),
    lq(24, 'simple syrup', 'mint syrup', 'mint syrup (2 cups sugar dissolved in 2 cups hot water, steeped with 2 packed cups mint leaves, strained and cooled; 3 cups of mint in all is about 3 bunches)'),
    lq(38, 'water', 'mint water', 'mint water (cold water blended with 1 packed cup mint leaves, then strained)'),
    'Optional to finish: club soda and mint sprigs',
  ],
  prep: [
    'Make the mint syrup: stir the sugar into the hot water until dissolved, add the mint leaves, steep 20 minutes, strain, then chill until cold.',
    'Make the mint water: blend the cold water with the mint leaves for 30 seconds and pour through a fine strainer. This gives the slush its fresh green flavor.',
    'Stir the rum, lime juice, mint syrup and mint water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Top each glass with a splash of club soda and a mint sprig (optional).',
});

add({ id: 'new-3d68661130', n: 'Mango Margarita Slush', tw: 'Mango Lime Slush', pour: 8, t: 50, h: 20,
  de: 'Ripe mango, blanco tequila and lime with a chile-lime rim: a fruity margarita that tastes like summer.',
  items: [
    sp(16, 'tequila', 40, 'blanco tequila', 'blanco tequila, 80-proof'),
    sp(4, 'cointreau', 40, 'Cointreau', 'Cointreau (orange liqueur), 80-proof'),
    lq(36, 'mango puree', 'mango purée', 'mango purée (about 4 large ripe mangoes or 2 1/4 lb thawed frozen mango chunks, blended and strained)'),
    lq(10, 'lime juice', 'lime juice', 'fresh lime juice (about 10 limes)'),
    lq(12, 'agave syrup', 'agave syrup', AGAVE(12)),
    lq(16, 'water', 'water', 'cold water'),
    'Optional garnish: Tajín or chile-lime salt for the rims, and lime wheels',
  ],
  prep: [
    'Make the agave syrup: whisk the agave nectar with the warm water until smooth, then chill it until cold.',
    'Blend the mango (about 2 1/4 lb chunks) until silky, press through a fine strainer to catch any strings, and measure 4 1/2 cups. Stir in the water and the remaining ingredients in a large pitcher. Chill until cold.',
  ],
  garnish: 'For chile-lime rims, run a lime wedge around each glass and dip it in Tajín before filling (optional).',
});

add({ id: 'new-b97bd385d0', n: 'Painkiller Slush', tw: 'Pineapple Orange Coconut Slush', pour: 8, t: 45, h: 15,
  de: 'Navy rum, pineapple, orange and cream of coconut under a dusting of nutmeg: the British Virgin Islands classic, frozen.',
  notes: 'Contains coconut.',
  items: [
    sp(18, 'dark rum', 42, 'navy-style dark rum', 'navy-style dark rum, such as Pusser\'s, 84-proof (or any dark or gold rum; an 80-proof one lowers the ABV a little)'),
    lq(48, 'pineapple juice', 'pineapple juice', 'unsweetened pineapple juice, chilled'),
    lq(12, 'orange juice', 'orange juice', 'orange juice, chilled'),
    lq(14, 'cream of coconut', 'cream of coconut', 'cream of coconut, such as Coco López (stir the can well before measuring)'),
    'Optional garnish: freshly grated nutmeg and orange wedges',
  ],
  prep: [
    'Stir the cream of coconut in its can until smooth, then measure.',
    'Whisk the cream of coconut with about 2 cups of the pineapple juice until no lumps remain, then whisk in the rest of the pineapple juice, the orange juice and the rum. Chill until cold.',
  ],
  garnish: 'Grate fresh nutmeg over each glass and add an orange wedge (optional).',
});

// ---------- Other classics ----------
add({ id: 'new-4edd952d5f', n: 'Frosé', pour: 8, t: 60, h: 20,
  de: 'Dry rosé, strawberries and a squeeze of lemon, frozen into the pink slush that made frosé famous.',
  items: [
    sp(50, 'dry rosé wine', 12, 'dry rosé wine', 'dry rosé wine, 12% ABV (two 750 ml bottles, less a splash; a bold, fruity one works best)', '6 1/4 cups (50 oz)'),
    lq(18, 'strawberry puree', 'strawberry purée', 'strawberry purée (about 1 lb fresh or thawed frozen strawberries, hulled, blended and strained)'),
    lq(21, 'simple syrup', 'simple syrup', SYR(21)),
    lq(5, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 3 lemons)'),
    'Optional garnish: strawberry halves or lemon twists',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Blend the strawberries until completely smooth, press through a fine strainer to remove the seeds, and measure 2 1/4 cups.',
    'Stir the rosé, strawberry purée, syrup and lemon juice together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with a strawberry half or a lemon twist (optional).',
});

add({ id: 'new-88a155817b', n: 'Bushwhacker Slush', pour: 6, t: 40, h: 15,
  de: 'Dark rum, coffee liqueur, chocolate and coconut: the Pensacola beach-bar milkshake for grown-ups.',
  notes: 'Contains dairy and coconut. Coffee liqueur has a little caffeine.',
  items: [
    sp(14, 'dark rum', 40, 'dark rum', 'dark rum, 80-proof'),
    sp(12, 'coffee liqueur', 20, 'coffee liqueur', 'coffee liqueur, such as Kahlúa, 40-proof'),
    sp(10, 'creme de cacao', 24, 'dark crème de cacao', 'dark crème de cacao, 48-proof'),
    lq(12, 'cream of coconut', 'cream of coconut', 'cream of coconut, such as Coco López (stir the can well before measuring)'),
    lq(44, 'whole milk', 'whole milk', 'cold whole milk'),
    'Optional garnish: chocolate syrup for the glasses and freshly grated nutmeg',
  ],
  prep: [
    'Stir the cream of coconut in its can until smooth, then measure.',
    'Whisk the cream of coconut with 1 cup of the milk until smooth, then whisk in the rest of the milk, the rum, coffee liqueur and crème de cacao. Keep it cold in the fridge until you fill the machine.',
  ],
  garnish: 'Swirl a little chocolate syrup inside each glass before filling and finish with grated nutmeg (optional).',
});

add({ id: 'new-79c95d6eae', n: 'Frozen Paloma', pour: 8, t: 50, h: 20,
  de: 'Pink grapefruit, blanco tequila and lime with a pinch of salt: Mexico\'s favorite highball, frozen.',
  notes: 'Grapefruit interacts with some medications, such as certain statins.',
  items: [
    sp(20, 'tequila', 40, 'blanco tequila', 'blanco tequila, 80-proof'),
    lq(44, 'grapefruit juice', 'grapefruit juice', 'fresh pink grapefruit juice (about 6 large grapefruit) or 100% bottled'),
    lq(6, 'lime juice', 'lime juice', 'fresh lime juice (about 6 limes)'),
    lq(18, 'agave syrup', 'agave syrup', AGAVE(18)),
    lq(6, 'water', 'water', 'cold water'),
    '1/4 tsp kosher salt',
    'Optional to finish: grapefruit soda, grapefruit wedges and coarse salt for the rims',
  ],
  prep: [
    'Make the agave syrup: whisk the agave nectar with the warm water until smooth, then chill it until cold.',
    'Juice the grapefruit and limes and strain out the seeds and pulp.',
    'Stir the tequila, juices, agave syrup, water and salt together in a large pitcher until the salt dissolves. Chill until cold.',
  ],
  garnish: 'Salt the rims if you like, top with a splash of grapefruit soda and add a grapefruit wedge (optional).',
});

add({ id: 'new-1ddb253808', n: 'Frozen Aperol Spritz', pour: 8, t: 120, h: 20,
  de: 'Aperol and prosecco with a little orange, frozen into a bittersweet sunset-orange slush.',
  notes: 'The prosecco is flattened before it goes in; carbonation must not go in the machine.',
  items: [
    sp(25, 'aperol', 11, 'Aperol', 'Aperol, 22-proof (one 750 ml bottle)', '3 cups plus 2 tbsp (25 oz)'),
    sp(50, 'prosecco', 11, 'prosecco', 'prosecco, 11% ABV (two 750 ml bottles, less a splash), flattened first (see the steps)', '6 1/4 cups (50 oz)'),
    lq(4, 'orange juice', 'orange juice', 'orange juice, chilled'),
    lq(3, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 2 lemons)'),
    lq(12, 'simple syrup', 'simple syrup', SYR(12)),
    'Optional to finish: club soda or more prosecco, orange half-wheels and green olives',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Pour the prosecco slowly down the side of a large bowl (it will foam). Whisk gently for 1–2 minutes, then refrigerate it uncovered for at least 1 hour, stirring once or twice, until stirring raises no bubbles. Or open the bottles and refrigerate them overnight. Carbonation must not go in the machine.',
    'Stir in the Aperol, orange juice, lemon juice and syrup. Chill until cold.',
  ],
  garnish: 'Top each glass with a splash of club soda or fresh prosecco and add an orange half-wheel, plus a green olive on a pick if you like it Venetian-style (optional).',
});

add({ id: 'new-4861b73d91', n: 'Lemon Drop Slush', pour: 6, t: 60, h: 25,
  de: 'Vodka, Cointreau and lots of fresh lemon in a sugar-rimmed glass: sweet-tart and seriously lemony.',
  items: [
    sp(24, 'vodka', 40, 'vodka', 'vodka, 80-proof'),
    sp(8, 'cointreau', 40, 'Cointreau', 'Cointreau (orange liqueur), 80-proof'),
    lq(14, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 9 lemons; zest 2 of them first for the syrup)'),
    lq(24, 'simple syrup', 'lemon syrup', 'lemon syrup (2 cups sugar dissolved in 2 cups hot water with the zest of 2 lemons, strained and cooled)'),
    lq(24, 'water', 'water', 'cold water'),
    'Optional garnish: sugar for the rims and lemon twists',
  ],
  prep: [
    'Make the lemon syrup: zest 2 lemons into the hot water, stir in the sugar until it dissolves, steep 15 minutes, strain, then chill until cold.',
    'Juice the lemons and strain out the seeds.',
    'Stir the vodka, Cointreau, lemon juice, lemon syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'For sugared rims, run a lemon wedge around each glass and dip it in sugar before filling. Add a lemon twist (optional).',
});

add({ id: 'new-a267186bb2', n: 'Frozen Negroni', pour: 6, t: 45, h: 15,
  de: 'Gin, Campari and sweet vermouth, softened with fresh orange: a bittersweet, grown-up slush.',
  items: [
    sp(16, 'gin', 40, 'gin', 'London dry gin, 80-proof'),
    sp(16, 'campari', 24, 'Campari', 'Campari, 48-proof'),
    sp(16, 'sweet vermouth', 16, 'sweet vermouth', 'sweet vermouth, 16% ABV'),
    lq(20, 'orange juice', 'orange juice', 'fresh orange juice (about 7 oranges), strained'),
    lq(12, 'simple syrup', 'simple syrup', SYR(12)),
    lq(12, 'water', 'water', 'cold water'),
    'Optional garnish: orange peels or half-wheels',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Stir the gin, Campari, vermouth, orange juice, syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Twist an orange peel over each glass to release its oil, then drop it in (optional).',
});

// ---------- New: Spiked Slush Max (strong; small pours) ----------
add({ id: 'new-1689164927', n: 'Frozen Hurricane', pour: 5, t: 45, h: 15,
  de: 'Light and dark rum with passion fruit, orange, lime and grenadine: the New Orleans party drink, frozen and strong.',
  notes: 'This is a strong one; the pours are small on purpose.',
  items: [
    sp(18, 'white rum', 40, 'light rum', 'light (white) rum, 80-proof'),
    sp(18, 'dark rum', 40, 'dark rum', 'dark rum, 80-proof'),
    lq(24, 'passion fruit nectar', 'passion fruit nectar', 'passion fruit nectar, such as Goya or Ceres, chilled'),
    lq(12, 'orange juice', 'orange juice', 'orange juice, chilled'),
    lq(8, 'lime juice', 'lime juice', 'fresh lime juice (about 8 limes)'),
    lq(6, 'grenadine', 'grenadine', 'grenadine'),
    lq(6, 'simple syrup', 'simple syrup', SYR(6)),
    'Optional garnish: orange wheels and maraschino cherries',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Stir both rums, the passion fruit nectar, orange juice, lime juice, grenadine and syrup together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with an orange wheel and a cherry on a pick (optional).',
});

add({ id: 'new-a04dddb062', n: 'Frozen Mai Tai', pour: 5, t: 45, h: 15,
  de: 'Aged rum, fresh lime, orange liqueur and almond orgeat, with a dark-rum backbone: the real tiki classic, no pineapple needed.',
  notes: 'Contains almond (orgeat). This is a strong one; the pours are small on purpose.',
  items: [
    sp(22, 'gold rum', 40, 'aged gold rum', 'aged gold rum, such as Appleton Signature, 80-proof'),
    sp(10, 'dark rum', 40, 'dark Jamaican rum', 'dark Jamaican rum, 80-proof'),
    sp(6, 'cointreau', 40, 'Cointreau', 'Cointreau or another triple sec, 80-proof'),
    lq(16, 'lime juice', 'lime juice', 'fresh lime juice (about 16 limes; save a few spent halves for garnish)'),
    lq(10, 'orgeat', 'orgeat', 'orgeat (almond syrup), such as Torani or Monin'),
    lq(10, 'simple syrup', 'simple syrup', 'simple syrup (1 cup sugar dissolved in 1 cup hot water, cooled; makes about 1 1/2 cups, use 1 1/4 cups and save the rest)'),
    lq(18, 'water', 'water', 'cold water'),
    'Optional garnish: mint sprigs and spent lime shells',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely. Measure out 1 1/4 cups (10 oz) and save the rest.',
    'Stir both rums, the Cointreau, lime juice, orgeat, syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with a spent lime shell and a big sprig of mint, slapped first to wake it up (optional).',
});

add({ id: 'new-3395efb660', n: 'Espresso Martini Slush', pour: 5, t: 45, h: 15,
  de: 'Vodka, coffee liqueur and strong cold espresso, frozen into a rich, bittersweet after-dinner slush.',
  notes: 'Has caffeine: about 40–80 mg per 4–5 oz glass depending on the cold brew, up to a cup of coffee. This is a strong one; the pours are small on purpose.',
  items: [
    sp(30, 'vodka', 40, 'vodka', 'vodka, 80-proof'),
    sp(16, 'coffee liqueur', 20, 'coffee liqueur', 'coffee liqueur, such as Kahlúa, 40-proof'),
    lq(24, 'cold brew coffee', 'cold-brew concentrate', 'cold-brew concentrate (such as Starbucks or Stok), or strong espresso, chilled'),
    lq(18, 'simple syrup', 'simple syrup', SYR(18)),
    lq(6, 'water', 'water', 'cold water'),
    'Pinch of kosher salt',
    'Optional garnish: whole coffee beans',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Measure the cold-brew concentrate. If you use espresso instead, brew it ahead and chill it until cold; hot coffee must never go in the machine.',
    'Stir the vodka, coffee liqueur, coffee, syrup, water and salt together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Float three coffee beans on each glass (optional).',
});

add({ id: 'new-b327731061', n: 'Frozen Long Island Iced Tea', pour: 5, t: 120, h: 20,
  de: 'Vodka, gin, rum, tequila and Cointreau with lemon and a splash of cola: the five-spirit classic, frozen and fearless.',
  notes: 'This is a strong one; the pours are small on purpose. No tea in it, despite the name.',
  items: [
    sp(8, 'vodka', 40, 'vodka', 'vodka, 80-proof'),
    sp(8, 'gin', 40, 'gin', 'gin, 80-proof'),
    sp(8, 'white rum', 40, 'white rum', 'white rum, 80-proof'),
    sp(8, 'tequila', 40, 'blanco tequila', 'blanco tequila, 80-proof'),
    sp(8, 'cointreau', 40, 'Cointreau', 'Cointreau (orange liqueur), 80-proof'),
    lq(14, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 9 lemons)'),
    lq(18, 'simple syrup', 'simple syrup', SYR(18)),
    lq(20, 'cola', 'cola', 'cola, flattened first (see the steps)'),
    'Optional to finish: a splash of fresh cola and lemon wedges',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Pour the cola slowly down the side of a large bowl (it will foam). Whisk gently for 1–2 minutes, then refrigerate it uncovered for at least 1 hour, stirring once or twice, until stirring raises no bubbles. Or open the bottles or cans and refrigerate them overnight. Carbonation must not go in the machine.',
    'Stir in the five spirits, lemon juice and syrup. Chill until cold.',
  ],
  garnish: 'Top with a splash of fresh cola for color and add a lemon wedge (optional).',
});

add({ id: 'new-9255f02a93', n: 'Limoncello Basil Slush', pour: 5, t: 60, h: 25,
  de: 'Limoncello and vodka with fresh lemon and sweet basil: an Amalfi-coast lemon ice with a kick.',
  notes: 'This is a strong one; the pours are small on purpose.',
  items: [
    sp(32, 'limoncello', 30, 'limoncello', 'limoncello, 60-proof'),
    sp(12, 'vodka', 40, 'vodka', 'vodka, 80-proof'),
    lq(14, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 9 lemons)'),
    lq(9, 'simple syrup', 'basil syrup', 'basil syrup (3/4 cup sugar dissolved in 3/4 cup hot water, steeped with 1 packed cup basil leaves, strained and cooled)'),
    lq(27, 'water', 'basil water', 'basil water (cold water blended with 1/2 packed cup basil leaves, then strained)'),
    'Optional garnish: basil leaves and lemon wheels',
  ],
  prep: [
    'Make the basil syrup: stir the sugar into the hot water until dissolved, add the basil, steep 15 minutes, strain, then chill until cold.',
    'Make the basil water: blend the cold water with the basil for 30 seconds and pour through a fine strainer.',
    'Stir the limoncello, vodka, lemon juice, basil syrup and basil water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with a small basil leaf and a lemon wheel (optional).',
});

// ---------- New: mezcal and aged tequila ----------
add({ id: 'new-fb8a991ccf', n: 'Smoky Pineapple Mezcal Slush', pour: 6, t: 50, h: 20,
  de: 'Smoky mezcal meets sweet pineapple and sharp lime, with a chile-lime rim: tropical, smoky and bright.',
  items: [
    sp(20, 'mezcal', 40, 'mezcal', 'mezcal (espadín), 80-proof (or half mezcal, half blanco tequila for a gentler smoke)'),
    sp(4, 'cointreau', 40, 'Cointreau', 'Cointreau (orange liqueur), 80-proof'),
    lq(44, 'pineapple juice', 'pineapple juice', 'unsweetened pineapple juice, chilled'),
    lq(10, 'lime juice', 'lime juice', 'fresh lime juice (about 10 limes)'),
    lq(12, 'agave syrup', 'agave syrup', AGAVE(12)),
    lq(4, 'water', 'water', 'cold water'),
    'Optional: 1 jalapeño, sliced, to steep in the agave syrup for a little heat',
    'Optional garnish: Tajín or chile-lime salt for the rims, and pineapple wedges',
  ],
  prep: [
    'Make the agave syrup: whisk the agave nectar with the warm water until smooth. For a spicy version, steep the sliced jalapeño in it for 20 minutes, then strain. Chill until cold.',
    'Stir the mezcal, Cointreau, pineapple juice, lime juice, agave syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'For chile-lime rims, run a lime wedge around each glass and dip it in Tajín before filling. Add a pineapple wedge (optional).',
});

add({ id: 'new-5b62628305', n: 'Blood Orange Reposado Slush', pour: 6, t: 50, h: 20,
  de: 'Ruby blood orange and lime with mellow reposado tequila: a winter-citrus margarita with real depth.',
  notes: 'Blood oranges are in season from about December to April; regular orange juice works the rest of the year.',
  items: [
    sp(20, 'tequila', 40, 'reposado tequila', 'reposado tequila, 80-proof'),
    sp(4, 'cointreau', 40, 'Cointreau', 'Cointreau (orange liqueur), 80-proof'),
    lq(44, 'blood orange juice', 'blood orange juice', 'fresh blood orange juice (about 16 blood oranges) or 100% bottled'),
    lq(8, 'lime juice', 'lime juice', 'fresh lime juice (about 8 limes)'),
    lq(12, 'agave syrup', 'agave syrup', AGAVE(12)),
    lq(6, 'water', 'water', 'cold water'),
    'Pinch of kosher salt',
    'Optional garnish: blood orange wheels',
  ],
  prep: [
    'Make the agave syrup: whisk the agave nectar with the warm water until smooth, then chill it until cold.',
    'Juice the blood oranges and limes and strain out the seeds and pulp.',
    'Stir the tequila, Cointreau, juices, agave syrup, water and salt together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with a blood orange wheel (optional).',
});

add({ id: 'new-dbcde514a4', n: 'Horchata Reposado Slush', pour: 6, t: 50, h: 20,
  de: 'Cinnamon, vanilla and creamy RumChata with smooth reposado tequila: horchata, frozen and spiked.',
  notes: 'Contains dairy (RumChata, milk and condensed milk).',
  items: [
    sp(16, 'rumchata', 13.75, 'RumChata', 'RumChata (cinnamon cream liqueur), 27.5-proof'),
    sp(18, 'tequila', 40, 'reposado tequila', 'reposado tequila, 80-proof'),
    lq(42, 'whole milk', 'whole milk', 'cold whole milk'),
    lq(12, 'simple syrup', 'cinnamon syrup', 'cinnamon syrup (1 cup sugar dissolved in 1 cup hot water with 3 cinnamon sticks, simmered 5 minutes, strained and cooled)'),
    lq(4, 'sweetened condensed milk', 'sweetened condensed milk', 'sweetened condensed milk'),
    '1 tsp vanilla extract',
    'Optional garnish: ground cinnamon and cinnamon sticks',
  ],
  prep: [
    'Make the cinnamon syrup: simmer the sugar, water and cinnamon sticks for 5 minutes, strain, then chill it until cold. Measure 1 1/2 cups (12 oz), topping up with water if it cooked down.',
    'Whisk the condensed milk with 1 cup of the milk until smooth, then whisk in the rest of the milk, the RumChata, tequila, cinnamon syrup and vanilla. Keep it cold in the fridge until you fill the machine.',
  ],
  garnish: 'Dust each glass with ground cinnamon and add a cinnamon stick (optional).',
});

// ---------- New: wine, prosecco and beer ----------
add({ id: 'new-66c5e07294', n: 'Lemon Shandy Slush', pour: 8, t: 120, h: 20,
  de: 'Belgian-style wheat beer and lemonade, frozen: the lightest pour on the list and a perfect patio sipper.',
  notes: 'Contains wheat and gluten (beer). A splash of vodka keeps it inside the machine\'s range even with a lighter beer. The beer is flattened before it goes in; carbonation must not go in the machine.',
  items: [
    sp(60, 'wheat beer', 5, 'wheat beer', 'Belgian-style wheat beer, 5% ABV, such as Blue Moon (five 12-oz bottles), flattened first (see the steps)', '7 1/2 cups (60 oz)'),
    lq(24, 'frozen lemonade concentrate', 'frozen lemonade concentrate', 'frozen lemonade concentrate, thawed (two 12-oz cans)'),
    sp(6, 'vodka', 40, 'vodka', 'vodka, 80-proof'),
    lq(4, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 3 lemons)'),
    'Optional garnish: orange or lemon wheels',
  ],
  prep: [
    'Pour the beer slowly down the side of a large bowl (it will foam). Whisk gently for 1–2 minutes, then refrigerate it uncovered for at least 1 hour, stirring once or twice, until stirring raises no bubbles. Or open the bottles and refrigerate them overnight. Carbonation must not go in the machine.',
    'Stir in the thawed lemonade concentrate (still cold), vodka and lemon juice until smooth. Chill until cold.',
  ],
  garnish: 'Garnish with an orange or lemon wheel (optional).',
});

add({ id: 'new-4ab3eea5ad', n: 'Red Sangria Slush', pour: 8, t: 60, h: 20,
  de: 'Fruity Spanish red wine with orange, lemon and orange liqueur, frozen with a whisper of cinnamon.',
  items: [
    sp(50, 'dry red wine', 13, 'dry red wine', 'fruity dry red wine, 13% ABV, such as garnacha or tempranillo (two 750 ml bottles, less a splash)', '6 1/4 cups (50 oz)'),
    sp(6, 'cointreau', 40, 'Cointreau', 'Cointreau (orange liqueur), 80-proof'),
    lq(13, 'orange juice', 'orange juice', 'fresh orange juice (about 5 oranges), strained'),
    lq(4, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 3 lemons)'),
    lq(21, 'simple syrup', 'cinnamon syrup', 'cinnamon-orange syrup (1 3/4 cups sugar dissolved in 1 3/4 cups hot water with 1 cinnamon stick and 2 strips orange peel, strained and cooled)'),
    'Optional garnish: diced apple, orange slices and berries',
  ],
  prep: [
    'Make the syrup: stir the sugar into the hot water with the cinnamon stick and orange peel until dissolved, steep 15 minutes, strain, then chill until cold.',
    'Stir the wine, Cointreau, orange juice, lemon juice and syrup together in a large pitcher. Chill until cold. Pick a soft, fruity red: big tannic wines taste harsh when frozen.',
  ],
  garnish: 'Spoon a little diced apple, orange and a few berries on top of each glass (optional).',
});

add({ id: 'new-5d86b85f63', n: 'Peach Bellini Slush', pour: 8, t: 120, h: 25,
  de: 'Ripe peach purée and prosecco with a touch of peach schnapps: the Venetian brunch classic, frozen.',
  notes: 'The prosecco is flattened before it goes in; carbonation must not go in the machine.',
  items: [
    sp(42, 'prosecco', 11, 'prosecco', 'prosecco, 11% ABV (about 1 2/3 bottles), flattened first (see the steps)'),
    lq(28, 'peach puree', 'peach purée', 'peach purée (about 2 lb ripe or thawed frozen peaches, peeled, blended and strained)'),
    sp(6, 'peach schnapps', 15, 'peach schnapps', 'peach schnapps, 30-proof'),
    lq(16, 'simple syrup', 'simple syrup', 'simple syrup (1 1/3 cups sugar dissolved in 1 1/3 cups hot water, cooled)'),
    lq(2, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 1 lemon)'),
    'Optional to finish: a splash of fresh prosecco, peach slices and a few raspberries',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Blend the peaches until silky, press through a fine strainer and measure 3 1/2 cups; stir in the lemon juice so the purée stays bright.',
    'Pour the prosecco slowly down the side of a large bowl (it will foam). Whisk gently for 1–2 minutes, then refrigerate it uncovered for at least 1 hour, stirring once or twice, until stirring raises no bubbles. Or open the bottles and refrigerate them overnight. Carbonation must not go in the machine.',
    'Stir the flat prosecco, peach purée, schnapps and syrup together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Top each glass with a splash of fresh prosecco and add a peach slice or a couple of raspberries (optional).',
});

// ---------- New: nut, coffee and creamy ----------
add({ id: 'new-efb2092eb9', n: 'Amaretto Sour Slush', pour: 6, t: 50, h: 20,
  de: 'Sweet almond amaretto with a big hit of fresh lemon: the sweet-and-sour favorite, frozen.',
  notes: 'Tree nuts: many amarettos are made with almonds (Disaronno uses apricot kernels); check the bottle if anyone has a nut allergy.',
  items: [
    sp(28, 'amaretto', 28, 'amaretto', 'amaretto, such as Disaronno, 56-proof'),
    sp(8, 'vodka', 40, 'vodka', 'vodka, 80-proof'),
    lq(14, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 9 lemons)'),
    lq(12, 'simple syrup', 'simple syrup', SYR(12)),
    lq(32, 'water', 'water', 'cold water'),
    'Optional garnish: orange half-wheels and maraschino or Luxardo cherries',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Juice the lemons and strain out the seeds.',
    'Stir the amaretto, vodka, lemon juice, syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with an orange half-wheel and a cherry on a pick (optional).',
});

add({ id: 'new-c91c52a459', n: 'Toasted Almond Slush', pour: 6, t: 40, h: 15,
  de: 'Amaretto, coffee liqueur and cream, frozen: tastes like a toasted almond ice cream bar.',
  notes: 'Contains dairy and tree nuts (amaretto; toasted almond garnish). Coffee liqueur has a little caffeine.',
  items: [
    sp(16, 'amaretto', 28, 'amaretto', 'amaretto, 56-proof'),
    sp(16, 'coffee liqueur', 20, 'coffee liqueur', 'coffee liqueur, such as Kahlúa, 40-proof'),
    sp(8, 'vodka', 40, 'vodka', 'vodka, 80-proof'),
    lq(20, 'half and half', 'half-and-half', 'cold half-and-half'),
    lq(26, 'whole milk', 'whole milk', 'cold whole milk'),
    lq(6, 'simple syrup', 'simple syrup', SYR(6)),
    'Optional garnish: toasted sliced almonds',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Whisk the half-and-half, milk, amaretto, coffee liqueur, vodka and syrup together in a large pitcher. Keep it cold in the fridge until you fill the machine.',
  ],
  garnish: 'Sprinkle a few toasted sliced almonds on top (optional).',
});

add({ id: 'new-eb09a52ae2', n: 'Frozen Grasshopper', pour: 6, t: 30, h: 10,
  de: 'Crème de menthe, white crème de cacao and cream: the minty-chocolate supper-club dessert drink, frozen pale green.',
  notes: 'Contains dairy. Crème de menthe proofs vary (some are 30-proof), so check your bottle.',
  items: [
    sp(16, 'creme de menthe', 24, 'green crème de menthe', 'green crème de menthe, 48-proof'),
    sp(16, 'creme de cacao', 24, 'white crème de cacao', 'white crème de cacao, 48-proof'),
    lq(44, 'whole milk', 'whole milk', 'cold whole milk'),
    lq(16, 'half and half', 'half-and-half', 'cold half-and-half'),
    'Optional garnish: shaved dark chocolate and mint leaves',
  ],
  prep: [
    'Whisk the milk, half-and-half, crème de menthe and crème de cacao together in a large pitcher. Keep it cold in the fridge until you fill the machine.',
  ],
  garnish: 'Top with shaved dark chocolate and a mint leaf (optional).',
});

add({ id: 'new-ba34e522a9', n: 'Spiced Rum Eggnog Slush', pour: 6, t: 30, h: 10,
  de: 'Holiday eggnog spiked with spiced and dark rum, frozen thick and finished with fresh nutmeg.',
  notes: 'Contains dairy and eggs (eggnog). Eggnog is in stores from about November to early January.',
  items: [
    sp(20, 'spiced rum', 35, 'spiced rum', 'spiced rum, such as Captain Morgan, 70-proof'),
    sp(6, 'dark rum', 40, 'dark rum', 'dark rum, 80-proof'),
    lq(58, 'eggnog', 'eggnog', 'cold store-bought dairy eggnog, non-alcoholic (from the dairy case, not the liquor aisle; most of a half-gallon)'),
    lq(8, 'simple syrup', 'simple syrup', 'simple syrup (2/3 cup sugar dissolved in 2/3 cup hot water, cooled)'),
    '1/4 tsp ground cinnamon',
    'Optional garnish: freshly grated nutmeg and cinnamon sticks',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Whisk the eggnog, both rums, syrup and cinnamon together in a large pitcher. Keep it cold in the fridge until you fill the machine.',
  ],
  garnish: 'Grate fresh nutmeg over each glass and add a cinnamon stick (optional).',
});

// ---------- New: gin and vodka ----------
add({ id: 'new-e51045813e', n: 'Blackberry Bramble Slush', pour: 6, t: 60, h: 25,
  de: 'Gin, fresh lemon and ripe blackberries with a splash of blackberry liqueur: a jammy, tart London classic, frozen.',
  items: [
    sp(22, 'gin', 40, 'gin', 'London dry gin, 80-proof'),
    sp(6, 'raspberry liqueur', 16, 'blackberry liqueur', 'blackberry liqueur (crème de mûre, such as Giffard), 32-proof, or a raspberry liqueur such as DeKuyper Razzmatazz'),
    lq(28, 'blackberry puree', 'blackberry purée', 'blackberry purée (about 1 3/4 lb fresh or thawed frozen blackberries, blended and strained)'),
    lq(12, 'lemon juice', 'lemon juice', 'fresh lemon juice (about 8 lemons)'),
    lq(18, 'simple syrup', 'simple syrup', SYR(18)),
    lq(8, 'water', 'water', 'cold water'),
    'Optional garnish: fresh blackberries and lemon wheels',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Blend the blackberries until smooth and press through a fine strainer to remove every seed; measure 3 1/2 cups.',
    'Stir the gin, liqueur, purée, lemon juice, syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with a blackberry and a lemon wheel on a pick (optional).',
});

add({ id: 'new-493e3aaa18', n: 'Cranberry Mule Slush', pour: 6, t: 120, h: 25,
  de: 'Vodka, tart cranberry, fresh ginger and lime: a holiday Moscow mule, frozen.',
  notes: 'The ginger beer is flattened before it goes in; carbonation must not go in the machine.',
  items: [
    sp(24, 'vodka', 40, 'vodka', 'vodka, 80-proof'),
    lq(28, 'cranberry juice cocktail', 'cranberry juice cocktail', 'cranberry juice cocktail, chilled'),
    lq(20, 'ginger beer', 'ginger beer', 'ginger beer, flattened first (open two 12-oz cans, flatten, then measure 2 1/2 cups; save the rest)'),
    lq(8, 'lime juice', 'lime juice', 'fresh lime juice (about 8 limes)'),
    lq(14, 'simple syrup', 'ginger syrup', 'ginger syrup (1 1/4 cups sugar dissolved in 1 1/4 cups hot water, simmered 10 minutes with a 3-inch piece of sliced fresh ginger, strained and cooled; measure 1 3/4 cups)'),
    'Optional garnish: fresh cranberries, lime wheels and rosemary sprigs',
  ],
  prep: [
    'Make the ginger syrup: simmer the sugar, water and sliced ginger for 10 minutes, strain, then chill until cold. Measure 1 3/4 cups (14 oz), topping up with water if it cooked down.',
    'Pour the ginger beer slowly down the side of a large bowl (it will foam). Whisk gently for 1–2 minutes, then refrigerate it uncovered for at least 1 hour, stirring once or twice, until stirring raises no bubbles. Or open the cans and refrigerate them overnight. Carbonation must not go in the machine.',
    'Stir in the vodka, cranberry juice, lime juice and ginger syrup. Chill until cold.',
  ],
  garnish: 'Garnish with a few fresh cranberries, a lime wheel and a small rosemary sprig (optional).',
});

add({ id: 'new-d7713bce4e', n: 'Elderflower Cucumber Gin Slush', pour: 6, t: 60, h: 25,
  de: 'Crisp cucumber, floral elderflower, gin and lime: cool, garden-fresh and dangerously easy to drink.',
  items: [
    sp(20, 'gin', 40, 'gin', 'London dry gin, 80-proof'),
    sp(10, 'elderflower liqueur', 20, 'elderflower liqueur', 'elderflower liqueur, such as St-Germain, 40-proof'),
    lq(24, 'cucumber juice', 'cucumber juice', 'cucumber juice (about 2 large English cucumbers, blended and strained)'),
    lq(12, 'lime juice', 'lime juice', 'fresh lime juice (about 12 limes)'),
    lq(21, 'simple syrup', 'simple syrup', SYR(21)),
    lq(7, 'water', 'water', 'cold water'),
    'Optional garnish: cucumber ribbons and mint sprigs',
  ],
  prep: [
    'Make the simple syrup: stir the sugar into the hot water until it dissolves, then cool it completely.',
    'Chop the cucumbers (no need to peel), blend until smooth and press through a fine strainer; measure 3 cups.',
    'Stir the gin, elderflower liqueur, cucumber juice, lime juice, syrup and water together in a large pitcher. Chill until cold.',
  ],
  garnish: 'Garnish with a cucumber ribbon and a mint sprig (optional).',
});
};
