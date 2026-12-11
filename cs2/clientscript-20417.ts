//
function script20417(): void {
    var int0 = comp(1663, 59);  // christmas_weekends:winter_weeks_info_title
    var int1 = comp(1663, 60);  // christmas_weekends:winter_weeks_info_date
    var int2 = comp(1663, 61);  // christmas_weekends:winter_weeks_info_time
    var int3 = comp(1663, 62);  // christmas_weekends:winter_weeks_info_text_layer
    var int4 = 0;
    var int5 = 4;
    var int6 = 4;
    var int7 = IF_GETWIDTH(int3);
    var int8 = 9941;
    var int9 = 19249;
    CC_DELETEALL(int3);
    switch (varbitplayer_60340) {
        case 1: {
            IF_SETTEXT("Week 2 - Skilling", int0);
            IF_SETTEXT("14th December - 20th December", int1);
            IF_SETTEXT(script20418(21681, 9056), int2);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "10% chance to receive an additional resource when training Gathering skills.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "10% chance to save resources or produce double items when training Artisan skills.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Receive 50% more XP when completing Agility courses.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Pickpocketing has a 20% increased chance of success.<col=941212>*</col>", int9);
            break;
        }
        case 2: {
            IF_SETTEXT("Week 3 - Bossing", int0);
            IF_SETTEXT("21st December - 27th December", int1);
            IF_SETTEXT(script20418(21682, 9063), int2);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Choice of Soul Reaper task.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Receive double reaper points when completing Soul Reaper tasks.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Elder overload cauldrons are active at War's Retreat.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "All deaths are safe for members, and free for non-members.", int9);
            break;
        }
        case 3: {
            IF_SETTEXT("Week 4 - Clue Scrolls", int0);
            IF_SETTEXT("28th December - 3rd January", int1);
            IF_SETTEXT(script20418(21683, 9070), int2);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "1 free reroll for clue scroll rewards per day.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "10% increased chance to get clue scrolls as drops and from pickpocketing.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Receive 50% more treasure trail points when completing clue scrolls.<col=941212>*</col>", int9);
            break;
        }
        default: {
            IF_SETTEXT("Week 1 - Combat", int0);
            IF_SETTEXT("8th December - 13th December", int1);
            IF_SETTEXT(script20418(21680, 9050), int2);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Choice between 2 Slayer tasks when assigned a new task.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Receive double slayer points when completing Slayer tasks.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Tier 4 luck is always active.<col=941212>*</col>", int9);
            [int4, int6] = script176(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, int8, 16, 16, "Charm drops give one more charm than normal.<col=941212>*</col>", int9);
            break;
        }
    };
    [int4, int6] = script12086(int3, IF_GETNEXTSUBID(int3), int5, int6, int7, "<br><col=941212>* Not available for Ironmen.</col>", int9);
    return;
}