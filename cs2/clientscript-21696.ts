//
function script21696(): void {
    var int0 = -1;
    var int1 = -1;
    var int2 = -1;
    var int3 = -1;
    [int0, int1, int2, int3] = script12594(0);
    var int4 = -1;
    var int5 = -1;
    var int6 = -1;
    var int7 = -1;
    var int8 = -1;
    var int9 = -1;
    var int10 = -1;
    var int11 = -1;
    [int4, int5, int6, int7, int8] = script16548(0);
    script21692();
    [int9, int10, int11] = [];
    var int12 = 32;
    var int13 = 3;
    var int14 = 0;
    var int15 = 0;
    var int16 = 24;
    script21694();
    var int17 = [];
    if ((script6431() == 1)) {
        int13 = 8;
        int12 = 42;
        int16 = 32;
    };
    IF_SETSIZE(0, int12, 1, 0, int2);
    stack(21695);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(5413);
    stack(11);
    IF_SETONVARTRANSMIT("Y", int2);
    int14 = script16549(int4, int16, int13, int14, 0);
    int14 = script16549(int5, int16, int13, int14, 0);
    int15 = script16549(int7, int16, int13, int15, 2);
    if ((int17 == 1)) {
        int15 = script16549(int8, int16, int13, int15, 2);
    } else if ((int8 != -1)) {
        IF_SETHIDE(true, int8);
    };
    CC_DELETEALL(int1);
    IF_SETSCROLLSIZE(0, 0, int1);
    IF_SETSCROLLPOS(0, 0, int1);
    if ((int6 != -1)) {
        IF_SETHIDE(true, int6);
    };
    if ((int3 != -1)) {
        IF_SETHIDE(true, int3);
    };
    if ((int9 != -1)) {
        IF_SETHIDE(false, int9);
        stack(IF_GETTEXT(comp(1678, 13)));  // droplog:loot_value_text
        script21699();
    };
    IF_SETSIZE(0, 0, 1, 1, int1);
    IF_SETOP(1, "Loot Settings", comp(1678, 14));  // droplog:open_parent_button_click
    stack(109969422);
    stack("Loot settings");
    script21693();
    IF_SETOP(1, "View Drops", comp(1678, 15));
    stack(109969423);
    stack("View drops");
    script21693();
    if ((int7 != -1)) {
        IF_SETOP(1, "Loot All", comp(1678, 24));
    };
    stack(109969432);
    stack("Loot all");
    script21693();
    if (((int8 != -1) && (int17 == 1))) {
        IF_SETOP(1, "Loot Custom", comp(1678, 22));
    };
    if ((int17 == 1)) {
        stack(109969430);
        stack("Loot custom");
        script21693();
    };
    IF_SETONOP(callback(), comp(1678, 14));  // droplog:open_parent_button_click
    IF_SETGRAPHIC(19381 as graphic, comp(1678, 19));
    stack(1);
    stack(0);
    script21701();
    stack(21700);
    stack(1);
    stack(1);
    IF_SETONMOUSEOVER("ii", 109969418);
    stack(21700);
    stack(1);
    stack(0);
    IF_SETONMOUSELEAVE("ii", 109969418);
    return;
}