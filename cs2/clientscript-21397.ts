//
function script21397(): void {
    if (((IF_FIND(int0) == 0) || (IF_FIND(int1) == 0))) {
        return;
    };
    var int3 = IF_GETWIDTH(int0);
    var int4 = IF_GETHEIGHT(int0);
    if (((int3 <= 0) || (int4 <= 0))) {
        return;
    };
    script21426();
    var int5 = [];
    var int6 = 330;
    var int7 = 0;
    script21396();
    var int8 = [];
    switch (int8) {
        case 0: {
            int6 = 330;
            break;
        }
        case 1: {
            int6 = 480;
            break;
        }
        case 2: {
            int6 = 630;
            break;
        }
    };
    int7 = SCALE(int6, 3, 4);
    if ((dbrow_getfield(int2, 1609824, 0) <= 1)) {
        IF_SETSIZE(0, 0, 1, 1, comp(1245, 6));  // adventure_guide_path_embed:path_scrolling
        IF_SETSIZE(0, 0, 1, 1, comp(1245, 8));  // adventure_guide_path_embed:path_scrollbar
    } else {
        IF_SETSIZE(0, 16, 1, 1, comp(1245, 6));  // adventure_guide_path_embed:path_scrolling
        IF_SETSIZE(0, 16, 1, 0, comp(1245, 8));  // adventure_guide_path_embed:path_scrollbar
        int6 = (int6 + 16);
    };
    IF_SETSIZE(int7, int6, 0, 0, comp(1245, 5));  // adventure_guide_path_embed:left_panel
    IF_SETSIZE(int5, (4 * 2), 0, 1, comp(1245, 10));  // adventure_guide_path_embed:right_panel
    var int9 = ((int7 + int5) + 28);
    var int10 = (int6 + 48);
    IF_SETPOSITION(0, 0, 1, 1, int1);
    IF_SETSIZE(int9, int10, 0, 0, int1);
    return;
}