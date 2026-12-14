//
function script20598(int0: number, int1: number): void {
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 35897;
    var int7 = 36523;
    switch (MAP_LANG()) {
        case 1: {
            int6 = 35899;
            int7 = 36524;
            break;
        }
        case 2: {
            int6 = 35898;
            int7 = 36525;
            break;
        }
        case 3: {
            int6 = 35900;
            int7 = 36526;
            break;
        }
    };
    CC_DELETEALL(int0);
    if ((script20612() == 0)) {
        IF_SETHIDE(false, comp(1494, 31));  // marketplace_featured:unavailable_layer
        script1106();
        script1108();
        return;
    };
    IF_SETHIDE(true, comp(1494, 31));  // marketplace_featured:unavailable_layer
    var int8 = 738;
    var int9 = 237;
    var int10 = int8;
    var int11 = int9;
    if ((int0 == comp(1494, 5))) {  // marketplace_featured:carousel_middle
        int8 = 650;
    };
    script15938(int0, UI_GETCATEGORY(IF_GETNEXTSUBID(int0)), UI_GETDYNID(IF_GETNEXTSUBID(int0)), 0, 0, 0, 0, int8, int9, 0, 0);
    var int12 = dbrow_getfield(int1, 1417264, 0);
    int12 = script20600(int12, int1);
    script7918(UI_GETCATEGORY(IF_GETNEXTSUBID(int0)), UI_GETDYNID(IF_GETNEXTSUBID(int0)), 0, 0, 1, 0, int10, int11, 0, 0, int12);
    CC_SETOP(1, "Select");
    if ((script6431() == 0)) {
        if ((int0 == comp(1494, 22))) {  // marketplace_featured:carousel_static
            int4 = IF_GETNEXTSUBID(int0);
            script7918(UI_GETCATEGORY(IF_GETNEXTSUBID(int0)), UI_GETDYNID(IF_GETNEXTSUBID(int0)), 0, 0, 2, 0, 0, 0, 1, 1, 35933);
            int5 = IF_GETNEXTSUBID(int0);
            script7918(UI_GETCATEGORY(IF_GETNEXTSUBID(int0)), UI_GETDYNID(IF_GETNEXTSUBID(int0)), 0, 0, 2, 0, 0, 0, 1, 1, 17037);
            CC_SETHIDE(true);
            IF_SETONMOUSEOVER(callback(script20601, int0, 1, int4, int5), int0);
            IF_SETONMOUSELEAVE(callback(script20601, int0, 0, int4, int5), int0);
        } else if ((int0 == comp(1494, 5))) {  // marketplace_featured:carousel_middle
            IF_SETHIDE(false, comp(1494, 18));  // marketplace_featured:carousel_standard_frame
        };
    };
    if ((dbrow_getfield(int1, 1417520, 0) == 0)) {
        IF_GETNEXTSUBID(int0);
        script7918(UI_GETCATEGORY(IF_GETNEXTSUBID(int0)), UI_GETDYNID(IF_GETNEXTSUBID(int0)), 0, 0, 0, 0, 128, 128, 0, 0, int6);
    } else if ((dbrow_getfield(int1, 1417552, 0) == 1)) {
        IF_GETNEXTSUBID(int0);
        script7918(UI_GETCATEGORY(IF_GETNEXTSUBID(int0)), UI_GETDYNID(IF_GETNEXTSUBID(int0)), 0, 0, 0, 0, 128, 128, 0, 0, int7);
    };
    if ((int0 == comp(1494, 5))) {  // marketplace_featured:carousel_middle
        script20599(int1, 97910796, 97910804, 97910805);
    };
    if ((int0 == comp(1494, 22))) {  // marketplace_featured:carousel_static
        script20599(int1, 97910807, 97910816, 97910817);
    };
    return;
}