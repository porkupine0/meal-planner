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
    lq(24, 'simple syrup', 'mint syrup', 'mint syrup (2 cups sugar dissolved in 2 cups hot water, steeped with 2 packed cups mint leaves, strained and cooled)'),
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
    lq(36, 'mango puree', 'mango purée', 'mango purée (about 4 large ripe mangoes or 2 lb thawed frozen mango chunks, blended and strained)'),
    lq(10, 'lime juice', 'lime juice', 'fresh lime juice (about 10 limes)'),
    lq(12, 'agave syrup', 'agave syrup', AGAVE(12)),
    lq(16, 'water', 'water', 'cold water'),
    'Optional garnish: Tajín or chile-lime salt for the rims, and lime wheels',
  ],
  prep: [
    'Make the agave syrup: whisk the agave nectar with the warm water until smooth, then chill it until cold.',
    'Blend the mango with the cold water until silky, press through a fine strainer to catch any strings, and stir in the remaining ingredients in a large pitcher. Chill until cold.',
  ],
  garnish: 'For chile-lime rims, run a lime wedge around each glass and dip it in Tajín before filling (optional).',
});

add({ id: 'new-b97bd385d0', n: 'Painkiller Slush', tw: 'Pineapple Orange Coconut Slush', pour: 8, t: 45, h: 15,
  de: 'Navy rum, pineapple, orange and cream of coconut under a dusting of nutmeg: the British Virgin Islands classic, frozen.',
  notes: 'Contains coconut.',
  items: [
    sp(18, 'dark rum', 42, 'navy-style dark rum', 'navy-style dark rum, such as Pusser\'s, 84-proof'),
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
};
