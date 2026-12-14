//
function script21349(): void {
    var int0 = varbitclient_14909;
    script21426();
    var int1 = [];
    IF_SETSIZE(int0, 0, 0, 1, comp(870, 10));  // adventure_guide_journey_main:left_panel
    IF_SETPOSITION((int0 + 4), 0, 0, 1, comp(870, 11));  // adventure_guide_journey_main:mid_panel
    IF_SETSIZE((((int0 + 4) + int1) + 4), 0, 1, 1, comp(870, 11));  // adventure_guide_journey_main:mid_panel
    IF_SETSIZE(int1, 0, 0, 1, comp(870, 19));
    IF_SETSIZE(0, 0, 1, 1, comp(870, 29));
    if ((script6431() == 1)) {
        IF_SETSIZE(54, 36, 0, 0, comp(870, 7));  // adventure_guide_journey_main:expand_list
        IF_SETSIZE(0, 40, 1, 1, comp(870, 8));  // adventure_guide_journey_main:left_panel_list
        IF_SETSIZE(0, 40, 1, 1, comp(870, 9));  // adventure_guide_journey_main:left_panel_scroll_events
    } else {
        IF_SETSIZE(54, 24, 0, 0, comp(870, 7));  // adventure_guide_journey_main:expand_list
        IF_SETSIZE(0, 28, 1, 1, comp(870, 8));  // adventure_guide_journey_main:left_panel_list
        IF_SETSIZE(0, 28, 1, 1, comp(870, 9));  // adventure_guide_journey_main:left_panel_scroll_events
    };
    IF_SETSIZE(0, 0, 1, 1, comp(870, 12));  // adventure_guide_journey_main:bespoke_window
    IF_SETSIZE(0, 0, 1, 1, comp(870, 21));
    return;
}