//
function script21389(): void {
    script21382();
    var int1 = [];
    varbitclient_14908 = MIN((varbitclient_14908 + 6), int1);
    stack(varbitclient_14888);
    stack(11);
    script21346();
    var int2 = IF_GETSCROLLX(comp(870, 16));  // adventure_guide_journey_main:journey_scroll_layer
    var int3 = IF_GETSCROLLY(comp(870, 16));  // adventure_guide_journey_main:journey_scroll_layer
    if ((CC_FINDBYCATEGORY(comp(870, 37), int0, 0) == 1)) {
        int2 = ((CC_GETX() + (CC_GETWIDTH() / 2)) - (IF_GETWIDTH(comp(870, 16)) / 2));  // adventure_guide_journey_main:journey_scroll_layer
        int3 = ((CC_GETY() + (CC_GETHEIGHT() / 2)) - (IF_GETHEIGHT(comp(870, 16)) / 2));  // adventure_guide_journey_main:journey_scroll_layer
    };
    IF_SETSCROLLPOS(int2, int3, comp(870, 16));  // adventure_guide_journey_main:journey_scroll_layer
    stack(57016337);
    stack(57016336);
    script21526();
    if ((varbitclient_14908 >= int1)) {
        varbitclient_14911 = 1;
        IF_SETONTIMER(callback(), comp(870, 17));  // adventure_guide_journey_main:journey_scroll_events
        return;
    };
    stack(21389);
    stack(int0);
    IF_SETONTIMER("i", 57016337);
    return;
}