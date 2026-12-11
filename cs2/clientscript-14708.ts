//
function script14708(int0: number, int1: number, string0: string, string1: string, string2: string): void {
    if (((script13749() == 1) && (IF_GETHIDE(comp(276, 27)) == false))) {  // toplevel_v2_mobile:chat_panel
        IF_SETHIDE(true, comp(512, 0));  // info_popup:bespoke_window
        return;
    };
    IF_SETHIDE(false, comp(512, 0));  // info_popup:bespoke_window
    if ((int0 == -1 as graphic)) {
        IF_SETSIZE(8, 24, 1, 0, comp(512, 4));  // info_popup:title
    } else {
        IF_SETSIZE(48, 24, 1, 0, comp(512, 4));  // info_popup:title
    };
    var int3 = 222;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    if ((STRING_LENGTH(string1) > 0)) {
        int4 = (18 * PARAHEIGHT(string1, int3, 29 as fontmetrics));
        int6 = (int4 + (2 * 4));
    };
    if ((STRING_LENGTH(string2) > 0)) {
        int5 = (16 * PARAHEIGHT(string2, int3, 26 as fontmetrics));
        int5 = (int5 + 4);
    };
    if ((int1 != -1 as graphic)) {
        int7 = 58;
        IF_SETGRAPHIC(int1, comp(512, 9));  // info_popup:graphic
    };
    if ((int2 != -1 as obj)) {
        int7 = 58;
        IF_SETOBJECT_HIGHRES(int2, 33554442);
        if ((int1 == -1 as graphic)) {
            script13959(33554441, 11954, 0);
        };
    };
    IF_SETSIZE(((2 * 4) + int7), int4, 1, 0, comp(512, 7));  // info_popup:subtitle
    IF_SETSIZE(((2 * 4) + int7), int6, 1, 1, comp(512, 8));  // info_popup:description
    var int8 = MIN(200, MAX(112, (((40 + 4) + int6) + int5)));
    IF_SETSIZE(300, int8, 0, 0, comp(512, 0));  // info_popup:bespoke_window
    IF_SETGRAPHIC(int0, comp(512, 3));  // info_popup:title_graphic
    IF_SETTEXT(string0, comp(512, 4));  // info_popup:title
    IF_SETTEXT(string1, comp(512, 7));  // info_popup:subtitle
    IF_SETTEXT(string2, comp(512, 8));  // info_popup:description
    IF_SETONTIMER(callback(script14709, CLIENTCLOCK()), comp(512, 2));  // info_popup:bespoke_window_content
    return;
}