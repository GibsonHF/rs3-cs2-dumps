//
function script21385(): void {
    script21382();
    var int0 = [];
    var int1 = MIN((varbitclient_14908 + 6), int0);
    if ((int1 != varbitclient_14908)) {
        varbitclient_14908 = int1;
        stack(varbitclient_14888);
        stack(5);
        script21346();
    };
    if ((varbitclient_14908 >= int0)) {
        varbitclient_14911 = 1;
        IF_SETONTIMER(callback(), comp(870, 17));  // adventure_guide_journey_main:journey_scroll_events
    };
    return;
}