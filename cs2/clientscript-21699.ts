//
function script21699(): void {
    var int0 = 0;
    var int1 = 0;
    var int2 = 0;
    if ((IF_FIND(comp(1678, 5)) == 0)) {  // droplog:open_parent_button_click
        return;
    };
    if ((IF_FIND(comp(1678, 12)) == 1)) {  // droplog:open_parent_button_graphic
        int0 = IF_GETWIDTH(comp(1678, 12));  // droplog:open_parent_button_graphic
    };
    if ((IF_FIND(comp(1678, 13)) == 1)) {  // droplog:loot_button_graphic
        int1 = (STRINGWIDTH(string0, IF_GETFONTMETRICS(comp(1678, 13))) + 2);  // droplog:loot_button_graphic
        IF_SETSIZE(int1, IF_GETHEIGHT(comp(1678, 13)), 0, 0, comp(1678, 13));  // droplog:loot_button_graphic
    };
    int2 = (int0 + int1);
    IF_SETSIZE(int2, IF_GETHEIGHT(comp(1678, 5)), 0, 0, comp(1678, 5));  // droplog:open_parent_button_click
    return;
}