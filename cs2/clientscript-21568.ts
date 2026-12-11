//
function script21568(): void {
    CC_DELETEALL(comp(1218, 249));  // skillguide:entry_list_content_layer
    CC_DELETEALL(comp(1218, 251));  // skillguide:entry_list_image_layer
    CC_DELETEALL(comp(1218, 247));  // skillguide:entry_list_background_layer
    var int1 = enum_getvalue(0, 26, 5420, int0);
    var int2 = -1;
    var int3 = 0;
    var int4 = -1;
    switch (varclient_1753) {
        case 22: {
            int2 = script20816();
            int3 = script20818(int2);
            break;
        }
    };
    var int5 = ENUM_GETOUTPUTCOUNT(int1);
    var int6 = (int5 + int3);
    define_array((int6 + 1));
    var int7 = 0;
    var int8 = -1;
    var int9 = 0;
    var int10 = 0;
    var int11 = -1;
    var int12 = 0;
    var int13 = 0;
    var int14 = 44;
    var int15 = 0;
    var int16 = 0;
    IF_SETHIDE(true, comp(1218, 241));  // skillguide:new_unlocks_layer
    while ((int7 < int5)) {
        [int16, int13] = script16268((int7 + 1), int6, int16, int13, enum_getvalue(0, 73, int1, int7), -1, 0, 120, varbitplayer_41394);
        pop_array(int7, (int7 + 1));
        int7 = (int7 + 1);
    };
    if (((int2 != -1) && (int3 > 0))) {
        switch (varclient_1753) {
            case 22: {
                unk11023(int2, 1515520, 1);
                int4 = dbrow_findnext();
                while ((int4 != -1)) {
                    [int16, int13] = script16268((int7 + 1), int6, int16, int13, -1, int4, 0, 120, varbitplayer_41394);
                    pop_array(int7, (int7 + 1));
                    int7 = (int7 + 1);
                    int4 = dbrow_findnext();
                };
                break;
            }
        };
    };
    pop_array(int6, -1);
    script17567(0, 79823097, 0, (int6 - 1));
    int7 = 0;
    IF_SETPARAM_INT(2221, push_array(int7), comp(1218, 249));  // skillguide:entry_list_content_layer
    IF_SETPARAM_INT(2222, push_array((int6 - 1)), comp(1218, 249));  // skillguide:entry_list_content_layer
    while ((int7 < int6)) {
        if ((CC_FIND(comp(1218, 249), push_array(int7)) == 1)) {  // skillguide:entry_list_content_layer
            CC_SETPARAM_INT(2221, push_array((int7 + 1)));
            if ((int7 > 0)) {
                CC_SETPARAM_INT(2222, push_array((int7 - 1)));
            };
        };
        int7 = (int7 + 1);
    };
    int7 = 0;
    script17568(0, 79823097, 0, (int6 - 1));
    IF_SETPARAM_INT(2223, push_array((int6 - 1)), comp(1218, 249));  // skillguide:entry_list_content_layer
    IF_SETPARAM_INT(2224, push_array(int7), comp(1218, 249));  // skillguide:entry_list_content_layer
    while ((int7 < int6)) {
        if ((CC_FIND(comp(1218, 249), push_array(int7)) == 1)) {  // skillguide:entry_list_content_layer
            CC_SETPARAM_INT(2224, push_array((int7 + 1)));
            if ((int7 > 0)) {
                CC_SETPARAM_INT(2223, push_array((int7 - 1)));
            };
        };
        int7 = (int7 + 1);
    };
    IF_SETSCROLLPOS(0, 0, comp(1218, 246));  // skillguide:entry_list_scroll_layer
    if ((varclient_1754 != 0)) {
        script5691(varclient_1753);
    } else {
        script21573();
        if (BRANCH_EQUALS(1)) {
            script5691(varclient_1753);
        };
    };
    return;
}