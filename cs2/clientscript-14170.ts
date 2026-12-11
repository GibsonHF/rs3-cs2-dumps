//
function script14170(): void {
    var int0 = script8074();
    if ((IF_HASSUB(int0) == 0)) {
        return;
    };
    var int1 = 0;
    var int2 = -1;
    var int3 = comp(-1, 65535);
    DB_LISTALL(360);
    var int4 = dbrow_findnext();
    while ((int4 != -1)) {
        if ((int1 == 0)) {
            int2 = dbrow_getfield(int4, 1474560, 0);
            int3 = dbrow_getfield(int4, 1474576, 0);
            if ((IF_HASSUBMODAL(int0, int2) == 1)) {
                int1 = 1;
            };
            int4 = dbrow_findnext();
        };
        if ((int1 == 0)) {
            script12478("[proc,interface_zoom_set_fullmodal] called, however, no interface was setup using [interface_fullscreen_interface]");
            return;
        };
        if ((int2 == 1253)) {
            IF_SETSIZE(800, 600, 0, 0, struct_getparam(40393, 3503));
        };
        var int5 = 0;
        var int6 = 0;
        var int7 = 0;
        var int8 = 0;
        var int9 = 0;
        var int10 = 0;
        if ((((varclient_6403 != 2) && (varclient_6403 != 8)) && (IF_FIND(int3) == 1))) {
            int9 = CC_GETWIDTH();
            if (((IF_HASSUB(struct_getparam(21300, 3505)) == 1) || (IF_HASSUB(comp(1477, 785)) == 1))) {  // toplevel_v2:side_modal_window_content
                int9 = (int9 + (210 + 10));
            };
            script4452((IF_GETX(comp(1477, 770)) + CC_GETX()), (IF_GETY(comp(1477, 770)) + CC_GETY()), int9, CC_GETHEIGHT());  // toplevel_v2:fullmodal_window_background
            script14171(96797440);
            script4204(5);
            return;
        };
        [int7, int8, int9, int10] = VIEWPORT_GETBOUNDS();
        if ((IF_FIND(int3) == 1)) {
            int5 = (IF_GETX(comp(1477, 770)) + CC_GETX());  // toplevel_v2:fullmodal_window_background
            int6 = (IF_GETY(comp(1477, 770)) + CC_GETY());  // toplevel_v2:fullmodal_window_background
            if ((int5 < int7)) {
                int9 = (int9 + (int7 - int5));
                int7 = int5;
            };
            if ((int6 < int8)) {
                int10 = (int10 + (int8 - int6));
                int8 = int6;
            };
            int9 = MAX(int9, CC_GETWIDTH());
            int10 = MAX(int10, CC_GETHEIGHT());
            if (((IF_HASSUB(struct_getparam(21300, 3505)) == 1) || (IF_HASSUB(comp(1477, 785)) == 1))) {  // toplevel_v2:side_modal_window_content
                int9 = (int9 + (210 + 10));
            };
            script4452(int7, int8, int9, int10);
            script14172(96797414, 96797440);
            script4204(5);
        };
        return;
    };
    if ((int1 == 0)) {
        script12478("[proc,interface_zoom_set_fullmodal] called, however, no interface was setup using [interface_fullscreen_interface]");
        return;
    };
    if ((int2 == 1253)) {
        IF_SETSIZE(800, 600, 0, 0, struct_getparam(40393, 3503));
    };
    int5 = 0;
    int6 = 0;
    int7 = 0;
    int8 = 0;
    int9 = 0;
    int10 = 0;
    if ((((varclient_6403 != 2) && (varclient_6403 != 8)) && (IF_FIND(int3) == 1))) {
        int9 = CC_GETWIDTH();
        if (((IF_HASSUB(struct_getparam(21300, 3505)) == 1) || (IF_HASSUB(comp(1477, 785)) == 1))) {  // toplevel_v2:side_modal_window_content
            int9 = (int9 + (210 + 10));
        };
        script4452((IF_GETX(comp(1477, 770)) + CC_GETX()), (IF_GETY(comp(1477, 770)) + CC_GETY()), int9, CC_GETHEIGHT());  // toplevel_v2:fullmodal_window_background
        script14171(96797440);
        script4204(5);
        return;
    };
    [int7, int8, int9, int10] = VIEWPORT_GETBOUNDS();
    if ((IF_FIND(int3) == 1)) {
        int5 = (IF_GETX(comp(1477, 770)) + CC_GETX());  // toplevel_v2:fullmodal_window_background
        int6 = (IF_GETY(comp(1477, 770)) + CC_GETY());  // toplevel_v2:fullmodal_window_background
        if ((int5 < int7)) {
            int9 = (int9 + (int7 - int5));
            int7 = int5;
        };
        if ((int6 < int8)) {
            int10 = (int10 + (int8 - int6));
            int8 = int6;
        };
        int9 = MAX(int9, CC_GETWIDTH());
        int10 = MAX(int10, CC_GETHEIGHT());
        if (((IF_HASSUB(struct_getparam(21300, 3505)) == 1) || (IF_HASSUB(comp(1477, 785)) == 1))) {  // toplevel_v2:side_modal_window_content
            int9 = (int9 + (210 + 10));
        };
        script4452(int7, int8, int9, int10);
        script14172(96797414, 96797440);
        script4204(5);
    };
    return;
}