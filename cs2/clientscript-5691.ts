//
function script5691(int0: number): void {
    IF_SETONTIMER(callback(), comp(1218, 251));  // skillguide:entry_list_image_layer
    IF_SETHIDE(true, comp(1218, 252));  // skillguide:entry_list_tooltip_layer
    script21573();
    var int1 = [];
    if (((varclient_1754 == 0) && (int1 == 0))) {
        return;
    };
    var int2 = varclient_1754;
    if ((int2 == 0)) {
        int2 = 2;
    };
    var int3 = -1;
    var int4 = 0;
    var int5 = 0;
    var int6 = 1;
    var int7 = 0;
    var int8 = 0;
    var int9 = 1;
    var int10 = 0;
    CC_DELETEALL(comp(1218, 251));  // skillguide:entry_list_image_layer
    CC_DELETEALL(comp(1218, 247));  // skillguide:entry_list_background_layer
    var int11 = 0;
    var int12 = STAT_BASE(enum_getvalue(0, 17, 681, varclient_1753));
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 48;
    var int17 = 0;
    var int18 = 1;
    var string0 = LOWERCASE(varclient_8607);
    stack(int0);
    stack(int2);
    stack(int4);
    script21572();
    int4 = [];
    int11 = int4;
    var int19 = -1;
    var int20 = -1;
    IF_SETHIDE(true, comp(1218, 243));  // skillguide:loading_text
    if ((IF_FIND(comp(1218, 249)) == 1)) {  // skillguide:entry_list_content_layer
        switch (varclient_1755) {
            case 1: {
                int3 = cc_getparam(2223);
                break;
            }
            case 2: {
                int3 = cc_getparam(2221);
                break;
            }
            case 3: {
                int3 = cc_getparam(2222);
                break;
            }
            default: {
                int3 = cc_getparam(2224);
                break;
            }
        };
    };
    while ((int3 != -1)) {
        if ((CC_FIND(comp(1218, 249), int3) == 1)) {  // skillguide:entry_list_content_layer
            int19 = cc_getparam(2569);
            int20 = cc_getparam(2568);
            int17 = 0;
            if (((int2 == 2) || (script12100(int19, int20) == int2))) {
                int17 = 1;
            } else if (((int2 == 1) && (script16271(int19, int20) == 1))) {
                int17 = 1;
            };
            int18 = 1;
            if ((((int17 == 1) && (int1 == 1)) && (STRING_INDEXOF_STRING(LOWERCASE(cc_getparam(5441)), string0, 0) == -1))) {
                int18 = 0;
            };
            if ((int17 == 1)) {
                if ((int18 == 1)) {
                    int5 = script2553(int19, int20);
                    if ((varbitplayer_41394 == 1)) {
                        if ((int5 == 1)) {
                            int8 = 0;
                            CC_SETPOSITION(0, 0, 0, 0);
                            CC_SETHIDE(true);
                        } else {
                            int15 = script12098(int19, int20);
                            switch (varclient_1755) {
                                case 1: {
                                    if (((int15 >= int14) && (int15 <= int12))) {
                                        int13 = (((int11 + (int16 * int7)) - IF_GETHEIGHT(comp(1218, 248))) + int16);  // skillguide:entry_list_scrollbar_layer
                                        int14 = int15;
                                    };
                                    break;
                                }
                                case 2: {
                                    break;
                                }
                                case 3: {
                                    break;
                                }
                                default: {
                                    if (((int15 > int14) && (int15 <= int12))) {
                                        int13 = (int11 + (int16 * int7));
                                        int14 = int15;
                                    };
                                    break;
                                }
                            };
                            int8 = 44;
                            int6 = 0;
                            CC_CREATE[1](comp(1218, 247), 5, IF_GETNEXTSUBID(comp(1218, 247)));  // skillguide:entry_list_background_layer
                            CC_SETSIZE[1](0, int8, 1, 0);
                            CC_SETPOSITION[1](0, (int11 + (int16 * int7)), 0, 0);
                            switch (varbitplayer_22875) {
                                case 1: {
                                    if ((int9 == 1)) {
                                        CC_SETGRAPHIC[1](812 as graphic);
                                        if ((int8 != 0)) {
                                            int9 = 0;
                                        };
                                    } else {
                                        CC_SETGRAPHIC[1](696 as graphic);
                                        if ((int8 != 0)) {
                                            int9 = 1;
                                        };
                                    };
                                    break;
                                }
                                case 2: {
                                    if ((int9 == 1)) {
                                        CC_SETGRAPHIC[1](6399 as graphic);
                                        if ((int8 != 0)) {
                                            int9 = 0;
                                        };
                                    } else {
                                        CC_SETGRAPHIC[1](6398 as graphic);
                                        if ((int8 != 0)) {
                                            int9 = 1;
                                        };
                                    };
                                    break;
                                }
                                default: {
                                    if ((int9 == 1)) {
                                        CC_SETGRAPHIC[1](9309 as graphic);
                                        if ((int8 != 0)) {
                                            int9 = 0;
                                        };
                                    } else {
                                        CC_SETGRAPHIC[1](9308 as graphic);
                                        if ((int8 != 0)) {
                                            int9 = 1;
                                        };
                                    };
                                    break;
                                }
                            };
                            int7 = (int7 + 1);
                            CC_SETPOSITION(5, int4, 0, 0);
                            CC_SETSIZE(0, 44, 1, 0);
                            stack(21570);
                            stack(int3);
                            stack(int4);
                            stack(int19);
                            stack(int20);
                            CC_SETONTIMER("iiii");
                            CC_SETHIDE(false);
                            int4 = (int4 + 48);
                        };
                    } else {
                        int15 = script12098(int19, int20);
                        switch (varclient_1755) {
                            case 1: {
                                if (((int15 >= int14) && (int15 <= int12))) {
                                    int13 = (((int11 + (int16 * int7)) - IF_GETHEIGHT(comp(1218, 248))) + int16);  // skillguide:entry_list_scrollbar_layer
                                    int14 = int15;
                                };
                                break;
                            }
                            case 2: {
                                break;
                            }
                            case 3: {
                                break;
                            }
                            default: {
                                if (((int15 > int14) && (int15 <= int12))) {
                                    int13 = (int11 + (int16 * int7));
                                    int14 = int15;
                                };
                                break;
                            }
                        };
                        int8 = 44;
                        int6 = 0;
                        CC_CREATE[1](comp(1218, 247), 5, IF_GETNEXTSUBID(comp(1218, 247)));  // skillguide:entry_list_background_layer
                        CC_SETSIZE[1](0, int8, 1, 0);
                        CC_SETPOSITION[1](0, (int11 + (int16 * int7)), 0, 0);
                        switch (varbitplayer_22875) {
                            case 1: {
                                if ((int9 == 1)) {
                                    CC_SETGRAPHIC[1](812 as graphic);
                                    if ((int8 != 0)) {
                                        int9 = 0;
                                    };
                                } else {
                                    CC_SETGRAPHIC[1](696 as graphic);
                                    if ((int8 != 0)) {
                                        int9 = 1;
                                    };
                                };
                                break;
                            }
                            case 2: {
                                if ((int9 == 1)) {
                                    CC_SETGRAPHIC[1](6399 as graphic);
                                    if ((int8 != 0)) {
                                        int9 = 0;
                                    };
                                } else {
                                    CC_SETGRAPHIC[1](6398 as graphic);
                                    if ((int8 != 0)) {
                                        int9 = 1;
                                    };
                                };
                                break;
                            }
                            default: {
                                if ((int9 == 1)) {
                                    CC_SETGRAPHIC[1](9309 as graphic);
                                    if ((int8 != 0)) {
                                        int9 = 0;
                                    };
                                } else {
                                    CC_SETGRAPHIC[1](9308 as graphic);
                                    if ((int8 != 0)) {
                                        int9 = 1;
                                    };
                                };
                                break;
                            }
                        };
                        int7 = (int7 + 1);
                        CC_SETPOSITION(5, int4, 0, 0);
                        CC_SETSIZE(0, 44, 1, 0);
                        stack(21570);
                        stack(int3);
                        stack(int4);
                        stack(int19);
                        stack(int20);
                        CC_SETONTIMER("iiii");
                        CC_SETHIDE(false);
                        int4 = (int4 + 48);
                    };
                } else {
                    CC_SETHIDE(true);
                };
            } else {
                CC_SETHIDE(true);
            };
            switch (varclient_1755) {
                case 1: {
                    int3 = cc_getparam(2223);
                    break;
                }
                case 2: {
                    int3 = cc_getparam(2221);
                    break;
                }
                case 3: {
                    int3 = cc_getparam(2222);
                    break;
                }
                default: {
                    int3 = cc_getparam(2224);
                    break;
                }
            };
        } else {
            int3 = -1;
        };
    };
    if ((int6 == 1)) {
        if ((int1 == 1)) {
            IF_SETTEXT(`No results found for ${varclient_8607} in ${enum_getvalue(0, 36, 108, int0)}`, comp(1218, 244));  // skillguide:members_filter_text
            IF_SETHIDE(false, comp(1218, 244));  // skillguide:members_filter_text
        } else if ((varclient_1753 == 27)) {
            if ((varbitplayer_41394 == 1)) {
                IF_SETTEXT("Invention is a members' only skill", comp(1218, 244));  // skillguide:members_filter_text
                IF_SETHIDE(false, comp(1218, 244));  // skillguide:members_filter_text
            } else if ((int6 == 1)) {
                if ((varbitplayer_41394 == 1)) {
                    IF_SETTEXT("No results found", comp(1218, 244));  // skillguide:members_filter_text
                    IF_SETHIDE(false, comp(1218, 244));  // skillguide:members_filter_text
                } else {
                    IF_SETHIDE(true, comp(1218, 244));  // skillguide:members_filter_text
                };
            } else {
                IF_SETHIDE(true, comp(1218, 244));  // skillguide:members_filter_text
            };
        } else if ((int6 == 1)) {
            if ((varbitplayer_41394 == 1)) {
                IF_SETTEXT("No results found", comp(1218, 244));  // skillguide:members_filter_text
                IF_SETHIDE(false, comp(1218, 244));  // skillguide:members_filter_text
            } else {
                IF_SETHIDE(true, comp(1218, 244));  // skillguide:members_filter_text
            };
        } else {
            IF_SETHIDE(true, comp(1218, 244));  // skillguide:members_filter_text
        };
    } else if ((varclient_1753 == 27)) {
        if ((varbitplayer_41394 == 1)) {
            IF_SETTEXT("Invention is a members' only skill", comp(1218, 244));  // skillguide:members_filter_text
            IF_SETHIDE(false, comp(1218, 244));  // skillguide:members_filter_text
        } else if ((int6 == 1)) {
            if ((varbitplayer_41394 == 1)) {
                IF_SETTEXT("No results found", comp(1218, 244));  // skillguide:members_filter_text
                IF_SETHIDE(false, comp(1218, 244));  // skillguide:members_filter_text
            } else {
                IF_SETHIDE(true, comp(1218, 244));  // skillguide:members_filter_text
            };
        } else {
            IF_SETHIDE(true, comp(1218, 244));  // skillguide:members_filter_text
        };
    } else if ((int6 == 1)) {
        if ((varbitplayer_41394 == 1)) {
            IF_SETTEXT("No results found", comp(1218, 244));  // skillguide:members_filter_text
            IF_SETHIDE(false, comp(1218, 244));  // skillguide:members_filter_text
        } else {
            IF_SETHIDE(true, comp(1218, 244));  // skillguide:members_filter_text
        };
    } else {
        IF_SETHIDE(true, comp(1218, 244));  // skillguide:members_filter_text
    };
    if ((int4 < IF_GETHEIGHT(comp(1218, 248)))) {  // skillguide:entry_list_scrollbar_layer
        IF_SETSCROLLSIZE(0, 0, comp(1218, 246));  // skillguide:entry_list_scroll_layer
    } else {
        IF_SETSCROLLSIZE(0, int4, comp(1218, 246));  // skillguide:entry_list_scroll_layer
    };
    if ((int11 > 0)) {
        int13 = 0;
    };
    if ((int1 == 1)) {
        IF_SETSCROLLPOS(0, 0, comp(1218, 246));  // skillguide:entry_list_scroll_layer
    } else {
        IF_SETSCROLLPOS(0, (int13 - 5), comp(1218, 246));  // skillguide:entry_list_scroll_layer
    };
    IF_SETSIZE(0, int4, 1, 0, comp(1218, 249));  // skillguide:entry_list_content_layer
    IF_SETSIZE(0, int4, 1, 0, comp(1218, 251));  // skillguide:entry_list_image_layer
    script31(79823096, 79823094, 5666, 5663, 5664, 5665, 5686, 5685);
    return;
}