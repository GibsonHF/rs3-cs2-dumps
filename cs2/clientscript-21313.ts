//
function script21313(): void {
    var int2 = IF_GETWIDTH(comp(1628, 4));  // adventure_guide_journey_main:onvar
    var int3 = IF_GETHEIGHT(comp(1628, 4));  // adventure_guide_journey_main:onvar
    if (((int2 <= 0) || (int3 <= 0))) {
        return;
    };
    if ((int1 == 0)) {
        varplayer_13772 = 0;
        CC_DELETEALL(comp(1628, 16));  // adventure_guide_journey_main:journey_scroll_layer
        CC_DELETEALL(comp(1628, 15));  // adventure_guide_journey_main:mid_panel_name
    };
    stack(106692615);
    script21314();
    stack(106692624);
    stack(106692623);
    stack(int1);
    script21316();
    var int4 = [];
    script19620(106692622, 106692621, int4, -1, -1, 0, 0, 0);
    return;
}