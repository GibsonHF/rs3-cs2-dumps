//
function script20414(): void {
    IF_SETTEXT("Seasonal Quest: Holiday Chicanery", comp(1662, 4));  // christmas_overview:event_overview_parchment_title_1
    IF_SETTEXT("Angelo the Snow Imp in the Christmas Village has a problem with the naughty list in this new seasonal quest.", comp(1662, 5));  // christmas_overview:event_overview_parchment_text_1
    IF_SETTEXT("Spread Christmas Joy", comp(1662, 6));  // christmas_overview:event_overview_parchment_title_2
    IF_SETTEXT("Members can deliver presents for Angelo to fellow players around the world to get the new White Santa Hat!", comp(1662, 7));  // christmas_overview:event_overview_parchment_text_2
    IF_SETTEXT("Christmas Spirit Shop", comp(1662, 8));  // christmas_overview:event_overview_parchment_title_3
    IF_SETTEXT("Earn Christmas spirit everywhere as you play. Spend your Christmas spirit in the Christmas Spirit Shop to earn classic holiday rewards.", comp(1662, 9));  // christmas_overview:event_overview_parchment_text_3
    IF_SETTEXT("Rewards", comp(1662, 10));  // christmas_overview:event_overview_parchment_title_4
    IF_SETTEXT("Santa's Lodge", comp(1662, 18));  // christmas_overview:event_overview_info_title
    IF_SETTEXT("Secure a spot on Santa's Nice List and join him in his lodge to obtain unique cosmetic rewards each week, including a chance at the Black Partyhat.<br><br>Visit Santa himself from 8pm to 10pm game time each Sunday until the 27th December.", comp(1662, 19));  // christmas_overview:event_overview_info_text
    IF_SETOBJECT(56161 as obj, 1, comp(1662, 11));  // christmas_overview:event_overview_parchment_reward_1
    var string0 = "Black Partyhat - Santa's Lodge (Member's only)";
    IF_SETOBJECT(64849 as obj, 1, comp(1662, 12));  // christmas_overview:event_overview_parchment_reward_2
    var string1 = "White Santa hat - Angelo's Present Delivery (Members only)";
    IF_SETOBJECT(64572 as obj, 1, comp(1662, 13));  // christmas_overview:event_overview_parchment_reward_3
    var string2 = "Christmas tree - Advent Calendar";
    IF_SETOBJECT(64867 as obj, 1, comp(1662, 14));  // christmas_overview:event_overview_parchment_reward_4
    var string3 = "Violet's Christmas Tree - Christmas Spirit Shop";
    IF_SETOBJECT(64854 as obj, 1, comp(1662, 15));  // christmas_overview:event_overview_parchment_reward_5
    var string4 = "Cosy Bobble Hat, Scarf and Mittens - Santa's Lodge";
    if ((script6431() == 1)) {
        IF_SETONCLICK(callback(script7774, string0, 108920843, -1, 0), comp(1662, 11));  // christmas_overview:event_overview_parchment_reward_1
        IF_SETONCLICK(callback(script7774, string1, 108920844, -1, 0), comp(1662, 12));  // christmas_overview:event_overview_parchment_reward_2
        IF_SETONCLICK(callback(script7774, string2, 108920845, -1, 0), comp(1662, 13));  // christmas_overview:event_overview_parchment_reward_3
        IF_SETONCLICK(callback(script7774, string3, 108920846, -1, 0), comp(1662, 14));  // christmas_overview:event_overview_parchment_reward_4
        IF_SETONCLICK(callback(script7774, string4, 108920847, -1, 0), comp(1662, 15));  // christmas_overview:event_overview_parchment_reward_5
    } else {
        IF_SETONMOUSEREPEAT(callback(script3876, string0, 108920843, -1), comp(1662, 11));  // christmas_overview:event_overview_parchment_reward_1
        IF_SETONMOUSEREPEAT(callback(script3876, string1, 108920844, -1), comp(1662, 12));  // christmas_overview:event_overview_parchment_reward_2
        IF_SETONMOUSEREPEAT(callback(script3876, string2, 108920845, -1), comp(1662, 13));  // christmas_overview:event_overview_parchment_reward_3
        IF_SETONMOUSEREPEAT(callback(script3876, string3, 108920846, -1), comp(1662, 14));  // christmas_overview:event_overview_parchment_reward_4
        IF_SETONMOUSEREPEAT(callback(script3876, string4, 108920847, -1), comp(1662, 15));  // christmas_overview:event_overview_parchment_reward_5
    };
    return;
}