//
function script5690(): void {
    stack(21564);
    stack(0);
    IF_SETONRESIZE("i", comp(1218, 250));  // skillguide:overview_scroll_layer
    IF_SETONTIMER(callback(), comp(1218, 251));  // skillguide:entry_list_image_layer
    if ((varclient_1753 <= 0)) {
        if ((varbitplayer_3264 > 0)) {
            varclient_1753 = varbitplayer_3264;
        } else {
            varclient_1753 = 8;
        };
    };
    IF_SETHIDE(false, comp(1218, 271));
    IF_SETHIDE(false, comp(1218, 261));  // skillguide:filter_button
    CC_DELETEALL(comp(1218, 249));  // skillguide:entry_list_content_layer
    CC_DELETEALL(comp(1218, 251));  // skillguide:entry_list_image_layer
    CC_DELETEALL(comp(1218, 247));  // skillguide:entry_list_background_layer
    var int0 = -1;
    var int1 = 0;
    var int2 = 0;
    var int3 = enum_getvalue(0, 26, 5420, varclient_1753);
    var int4 = ENUM_GETOUTPUTCOUNT(int3);
    var int5 = -1;
    var int6 = 0;
    var int7 = -1;
    switch (varclient_1753) {
        case 22: {
            int5 = script20816();
            int6 = script20818(int5);
            break;
        }
    };
    var int8 = (int4 + int6);
    define_array((int8 + 1));
    var int9 = 0;
    var int10 = 1;
    switch (varclient_1753) {
        case 1: {
            int10 = varclient_1469;
            break;
        }
        case 2: {
            int10 = varclient_1470;
            break;
        }
        case 5: {
            int10 = varclient_1471;
            break;
        }
        case 3: {
            int10 = varclient_1472;
            break;
        }
        case 7: {
            int10 = varclient_1473;
            break;
        }
        case 4: {
            int10 = varclient_1474;
            break;
        }
        case 6: {
            int10 = varclient_1475;
            break;
        }
        case 8: {
            int10 = varclient_1476;
            break;
        }
        case 9: {
            int10 = varclient_1477;
            break;
        }
        case 10: {
            int10 = varclient_1478;
            break;
        }
        case 11: {
            int10 = varclient_1479;
            break;
        }
        case 19: {
            int10 = varclient_1480;
            break;
        }
        case 13: {
            int10 = varclient_1481;
            break;
        }
        case 14: {
            int10 = varclient_1482;
            break;
        }
        case 15: {
            int10 = varclient_1483;
            break;
        }
        case 16: {
            int10 = varclient_1484;
            break;
        }
        case 17: {
            int10 = varclient_1485;
            break;
        }
        case 18: {
            int10 = varclient_1486;
            break;
        }
        case 12: {
            int10 = varclient_1487;
            break;
        }
        case 20: {
            int10 = varclient_1488;
            break;
        }
        case 21: {
            int10 = varclient_1489;
            break;
        }
        case 22: {
            int10 = varclient_1490;
            break;
        }
        case 23: {
            int10 = varclient_1491;
            break;
        }
        case 24: {
            int10 = varclient_1492;
            break;
        }
        case 25: {
            int10 = varclient_1493;
            break;
        }
        case 26: {
            int10 = varclient_3715;
            break;
        }
        case 27: {
            int10 = varclient_5125;
            break;
        }
        case 28: {
            int10 = varclient_6783;
            break;
        }
        case 29: {
            int10 = varclient_7292;
            break;
        }
    };
    script5712(varclient_1753);
    var int11 = STAT_BASE(enum_getvalue(0, 17, 681 as cs2enum, varclient_1753));
    var int12 = -1;
    var int13 = 0;
    var int14 = -1;
    var int15 = 0;
    var int16 = 0;
    var int17 = 44;
    if ((int11 > int10)) {
        stack(varclient_1753);
        stack(int10);
        script21823();
        int1 = [];
        if ((int1 > 0)) {
            stack(21824);
            stack(varclient_1753);
            stack(int10);
            stack(IF_GETWIDTH(comp(1218, 251)));  // skillguide:entry_list_image_layer
            IF_SETONTIMER("iii", 79823099);
        };
        while ((int9 < int4)) {
            [int1, int16] = script16268((int9 + 1), int8, int1, int16, enum_getvalue(0, 73, int3, int9), -1, int10, int11, 0);
            int9 = (int9 + 1);
        };
        if (((int5 != -1) && (int6 > 0))) {
            switch (varclient_1753) {
                case 22: {
                    unk11023(int5, 1515520, 1);
                    int7 = dbrow_findnext();
                    while ((int7 != -1)) {
                        [int1, int16] = script16268((int9 + 1), int8, int1, int16, -1, int7, int10, int11, 0);
                        int9 = (int9 + 1);
                        int7 = dbrow_findnext();
                    };
                    break;
                }
            };
        };
        if ((int1 > 0)) {
            script21569();
            script21576();
            IF_SETHIDE(true, comp(1218, 261));  // skillguide:filter_button
            IF_SETHIDE(true, comp(1218, 255));  // skillguide:sort_by_dropdown
            IF_SETHIDE(true, comp(1218, 258));  // skillguide:filter_by_dropdown
            IF_SETHIDE(true, comp(1218, 263));  // skillguide:search
            IF_SETHIDE(false, comp(1218, 241));  // skillguide:new_unlocks_layer
            IF_SETHIDE(true, comp(1218, 243));  // skillguide:loading_text
            if ((int1 < IF_GETHEIGHT(comp(1218, 248)))) {  // skillguide:entry_list_scrollbar_layer
                IF_SETSCROLLSIZE(0, 0, comp(1218, 246));  // skillguide:entry_list_scroll_layer
            } else {
                IF_SETSCROLLSIZE(0, int1, comp(1218, 246));  // skillguide:entry_list_scroll_layer
            };
            IF_SETSCROLLPOS(0, 0, comp(1218, 246));  // skillguide:entry_list_scroll_layer
            IF_SETSIZE(0, int1, 1, 0, comp(1218, 249));  // skillguide:entry_list_content_layer
            IF_SETSIZE(0, int1, 1, 0, comp(1218, 251));  // skillguide:entry_list_image_layer
            script7791(79823096, 79823094);
            return;
        };
        if ((varclient_1754 == 0)) {
            varclient_1754 = 1;
            script10428(79823107, 79823108, enum_getvalue(0, 26, 5421, varclient_1753), -1, "", varclient_1754, 0);
        };
    };
    IF_SETHIDE(false, comp(1218, 248));  // skillguide:entry_list_scrollbar_layer
    stack(varclient_1753);
    stack(varclient_1754);
    stack(int1);
    script21572();
    int1 = [];
    IF_SETONBUTTONCLICK(callback(script7808, enum_getvalue(0, 36, 108, varclient_1753)), 79823114);
    stack(varclient_1753);
    script21565();
    stack(varclient_1753);
    script21568();
    if ((varclient_1754 == 0)) {
        if ((int11 <= int10)) {
            script21573();
            if (BRANCH_EQUALS(0)) {
                script21567();
            } else {
                script21569();
            };
        } else {
            script21569();
        };
    } else {
        script21569();
    };
    return;
}