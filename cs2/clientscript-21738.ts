//
function script21738(): void {
    var int0 = 0;
    var int1 = 0;
    var int2 = 0;
    if ((IF_FIND(comp(1661, 2)) == 0)) {  // christmas_advent_calendar:calendar_layer
        return;
    };
    if (((IF_FIND(comp(1661, 1) /*christmas_advent_calendar:main_layer*/) == 1) && (IF_FIND(comp(1661, 4) /*christmas_advent_calendar:door_layer*/) == 1))) {
        int2 = IF_GETY(comp(1661, 4));  // christmas_advent_calendar:door_layer
        if ((int2 > 0)) {
            IF_SETSIZE(0, int2, 1, 0, comp(1661, 1));  // christmas_advent_calendar:main_layer
        };
    };
    if ((IF_FIND(comp(1661, 3)) == 1)) {  // christmas_advent_calendar:background
        IF_SETSIZE(0, 0, 1, 1, comp(1661, 3));  // christmas_advent_calendar:background
        if (((CC_FIND(comp(1661, 3), 0) == 1) && (CC_GETHIDE() == false))) {  // christmas_advent_calendar:background
            int0 = 10;
        };
        if (((CC_FIND(comp(1661, 3), 8) == 1) && (CC_GETHIDE() == false))) {  // christmas_advent_calendar:background
            int1 = 10;
        };
    };
    IF_SETSIZE(int0, int1, 1, 1, comp(1661, 2));  // christmas_advent_calendar:calendar_layer
    return;
}