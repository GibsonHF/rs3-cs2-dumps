//
function script21382(): void {
    var int0 = script12377((IF_GETWIDTH(comp(870, 16)) / 4), 80, 254);  // adventure_guide_journey_main:journey_scroll_layer
    if ((MODULO(int0, 2) == 1)) {
        int0 = (int0 + 1);
    };
    stack(int0);
    return;
}