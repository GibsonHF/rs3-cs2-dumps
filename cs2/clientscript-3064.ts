//
function script3064(int0: number): void {
    var int1 = WORLDLIST_SPECIFIC_THISWORLD();
    if ((TESTBIT(int1, 24) == 1)) {
        IF_SETTEXT("Play League", comp(906, 83));  // lobbyscreen:login_button_disabled
        IF_SETTEXTFONT(58 as fontmetrics, comp(906, 83));  // lobbyscreen:login_button_disabled
        IF_SETCOLOUR(0, comp(906, 83));  // lobbyscreen:login_button_disabled
        IF_SETHIDE(true, comp(906, 67));  // lobbyscreen:shadow
        IF_SETHIDE(true, comp(906, 76));  // lobbyscreen:login_button_small_hover
        IF_SETHIDE(false, comp(906, 79));  // lobbyscreen:login_button_small_hover_1
    } else {
        IF_SETTEXT("Play Now", comp(906, 83));  // lobbyscreen:login_button_disabled
        IF_SETTEXTFONT(58 as fontmetrics, comp(906, 83));  // lobbyscreen:login_button_disabled
        IF_SETCOLOUR(0, comp(906, 83));  // lobbyscreen:login_button_disabled
        IF_SETHIDE(true, comp(906, 79));  // lobbyscreen:login_button_small_hover_1
        if ((script6431() == 1)) {
            IF_SETHIDE(false, comp(906, 67));  // lobbyscreen:shadow
            IF_SETHIDE(true, comp(906, 76));  // lobbyscreen:login_button_small_hover
        } else {
            IF_SETHIDE(true, comp(906, 67));  // lobbyscreen:shadow
            IF_SETHIDE(false, comp(906, 76));  // lobbyscreen:login_button_small_hover
        };
    };
    IF_SETHIDE(int0, comp(906, 84));  // lobbyscreen:login_queue_info
    if ((int0 == true)) {
        IF_SETOP(1, "Play Now", comp(906, 82));  // lobbyscreen:login_button_text
        IF_SETONOP(callback(script3061, -2147483645), comp(906, 82));  // lobbyscreen:login_button_text
        IF_SETCOLOUR(16777215, comp(906, 78));  // lobbyscreen:login_button_leagues
        IF_SETCOLOUR(16777215, comp(906, 77));  // lobbyscreen:login_button_small_1
    } else {
        IF_CLEAROPS(comp(906, 82));  // lobbyscreen:login_button_text
        IF_SETONOP(callback(), comp(906, 82));  // lobbyscreen:login_button_text
        IF_SETCOLOUR(8224125, comp(906, 78));  // lobbyscreen:login_button_leagues
        IF_SETCOLOUR(8224125, comp(906, 77));  // lobbyscreen:login_button_small_1
    };
    script3065(int0);
    return;
}