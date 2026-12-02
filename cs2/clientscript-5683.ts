//
function script5683(int0: number): void {
    if ((varclient_1753 != int0)) {
        varclient_8607 = "";
        IF_SETTEXT("", comp(1218, 2));  // skillguide:skill_list_wrapper
        script21576();
    };
    IF_SETHIDE(true, comp(1218, 263));  // skillguide:members_filter_label
    IF_SETHIDE(true, comp(1218, 261));  // skillguide:filter_click
    CC_DELETEALL(comp(1218, 249));  // skillguide:info_holder_active_1
    CC_DELETEALL(comp(1218, 251));  // skillguide:members_locked_tooltip
    CC_DELETEALL(comp(1218, 247));  // skillguide:image_layer
    varclient_1753 = int0;
    varclient_1754 = script12842(int0);
    var int1 = -1;
    IF_SETHIDE(true, comp(1218, 244));  // skillguide:main_content_layer
    IF_SETHIDE(false, comp(1218, 243));  // skillguide:members_filter_text
    IF_SETHIDE(true, comp(1218, 252));  // skillguide:tooltip_fill
    if ((int0 > 0)) {
        IF_SETHIDE(false, comp(1218, 255));  // skillguide:main_content_scrollbar_layer
        IF_SETHIDE(false, comp(1218, 258));  // skillguide:sort_click
        IF_SETHIDE(false, comp(1218, 263));  // skillguide:members_filter_label
        IF_SETHIDE(false, comp(1218, 261));  // skillguide:filter_click
        IF_SETTEXT(enum_getvalue(0, 36, 108 as cs2enum, int0), comp(1218, 5));  // skillguide:player_level
        if ((varbitplayer_19007 == 1)) {
            IF_SETTEXT(`${inttostring(script11862(enum_getvalue(0, 17, 681, int0)), 10)}</col>`, comp(1218, 6));  // skillguide:skill_guide_layer
        } else {
            IF_SETTEXT(inttostring(STAT_BASE(enum_getvalue(0, 17, 681, int0)), 10), comp(1218, 6));  // skillguide:skill_guide_layer
        };
        int1 = enum_getvalue(0, 26, 5421, int0);
        script10428(79823107, 79823108, int1, -1, "", varclient_1754, 0);
        script10428(79823104, 79823105, 14116, -1, "", varclient_1755, 0);
        IF_SETTEXT(varclient_8607, 79822850);
        unk10992("Search...", -1701144064, 255, 79822850);
    };
    IF_SETHIDE(true, comp(1218, 21));  // skillguide:1x1_button_disabled_layer
    IF_SETHIDE(true, comp(1218, 37));  // skillguide:1x1_button_disabled_layer_1
    IF_SETHIDE(true, comp(1218, 45));  // skillguide:1x1_button_disabled_layer_2
    IF_SETHIDE(true, comp(1218, 166));  // skillguide:1x1_button_disabled_layer_3
    IF_SETHIDE(true, comp(1218, 222));  // skillguide:1x1_button_disabled_layer_4
    IF_SETHIDE(true, comp(1218, 214));  // skillguide:1x1_button_disabled_layer_5
    IF_SETHIDE(true, comp(1218, 77));  // skillguide:1x1_button_disabled_layer_6
    IF_SETHIDE(true, comp(1218, 53));  // skillguide:1x1_button_disabled_layer_7
    IF_SETHIDE(true, comp(1218, 61));  // skillguide:1x1_button_disabled_layer_8
    IF_SETHIDE(true, comp(1218, 70));  // skillguide:button_icon_crafting
    IF_SETHIDE(true, comp(1218, 85));  // skillguide:1x1_button_disabled_layer_10
    IF_SETHIDE(true, comp(1218, 133));  // skillguide:1x1_button_disabled_layer_11
    IF_SETHIDE(true, comp(1218, 117));  // skillguide:1x1_button_disabled_layer_12
    IF_SETHIDE(true, comp(1218, 190));  // skillguide:1x1_button_disabled_layer_13
    IF_SETHIDE(true, comp(1218, 238));  // skillguide:1x1_button_disabled_layer_14
    IF_SETHIDE(true, comp(1218, 182));  // skillguide:1x1_button_disabled_layer_15
    IF_SETHIDE(true, comp(1218, 109));  // skillguide:1x1_button_disabled_layer_16
    IF_SETHIDE(true, comp(1218, 158));  // skillguide:1x1_button_disabled_layer_17
    IF_SETHIDE(true, comp(1218, 125));  // skillguide:1x1_button_disabled_layer_18
    IF_SETHIDE(true, comp(1218, 13));  // skillguide:1x1_button_disabled_layer_19
    IF_SETHIDE(true, comp(1218, 198));  // skillguide:1x1_button_disabled_layer_20
    IF_SETHIDE(true, comp(1218, 206));  // skillguide:1x1_button_disabled_layer_21
    IF_SETHIDE(true, comp(1218, 101));  // skillguide:1x1_button_disabled_layer_22
    IF_SETHIDE(true, comp(1218, 141));  // skillguide:1x1_button_disabled_layer_23
    IF_SETHIDE(true, comp(1218, 230));  // skillguide:1x1_button_disabled_layer_24
    IF_SETHIDE(true, comp(1218, 93));  // skillguide:1x1_button_disabled_layer_25
    IF_SETHIDE(true, comp(1218, 149));  // skillguide:1x1_button_disabled_layer_26
    IF_SETHIDE(true, comp(1218, 29));  // skillguide:1x1_button_disabled_layer_27
    IF_SETHIDE(true, comp(1218, 174));  // skillguide:1x1_button_disabled_layer_28
    IF_SETHIDE(true, comp(1218, 17));  // skillguide:1x1_button_on_layer
    IF_SETHIDE(true, comp(1218, 33));  // skillguide:1x1_button_on_layer_1
    IF_SETHIDE(true, comp(1218, 41));  // skillguide:1x1_button_on_layer_2
    IF_SETHIDE(true, comp(1218, 162));  // skillguide:1x1_button_on_layer_3
    IF_SETHIDE(true, comp(1218, 218));  // skillguide:1x1_button_on_layer_4
    IF_SETHIDE(true, comp(1218, 210));  // skillguide:1x1_button_on_layer_5
    IF_SETHIDE(true, comp(1218, 73));  // skillguide:1x1_button_on_layer_6
    IF_SETHIDE(true, comp(1218, 49));  // skillguide:1x1_button_on_layer_7
    IF_SETHIDE(true, comp(1218, 57));  // skillguide:1x1_button_on_layer_8
    IF_SETHIDE(true, comp(1218, 65));  // skillguide:1x1_button_on_layer_9
    IF_SETHIDE(true, comp(1218, 81));  // skillguide:1x1_button_on_layer_10
    IF_SETHIDE(true, comp(1218, 129));  // skillguide:1x1_button_on_layer_11
    IF_SETHIDE(true, comp(1218, 113));  // skillguide:1x1_button_on_layer_12
    IF_SETHIDE(true, comp(1218, 186));  // skillguide:1x1_button_on_layer_13
    IF_SETHIDE(true, comp(1218, 234));  // skillguide:1x1_button_on_layer_14
    IF_SETHIDE(true, comp(1218, 178));  // skillguide:1x1_button_on_layer_15
    IF_SETHIDE(true, comp(1218, 105));  // skillguide:1x1_button_on_layer_16
    IF_SETHIDE(true, comp(1218, 154));  // skillguide:1x1_button_on_layer_17
    IF_SETHIDE(true, comp(1218, 121));  // skillguide:1x1_button_on_layer_18
    IF_SETHIDE(true, comp(1218, 9));  // skillguide:1x1_button_on_layer_19
    IF_SETHIDE(true, comp(1218, 194));  // skillguide:1x1_button_on_layer_20
    IF_SETHIDE(true, comp(1218, 202));  // skillguide:1x1_button_on_layer_21
    IF_SETHIDE(true, comp(1218, 97));  // skillguide:1x1_button_on_layer_22
    IF_SETHIDE(true, comp(1218, 137));  // skillguide:1x1_button_on_layer_23
    IF_SETHIDE(true, comp(1218, 226));  // skillguide:1x1_button_on_layer_24
    IF_SETHIDE(true, comp(1218, 89));  // skillguide:1x1_button_on_layer_25
    IF_SETHIDE(true, comp(1218, 145));  // skillguide:1x1_button_on_layer_26
    IF_SETHIDE(true, comp(1218, 25));  // skillguide:1x1_button_on_layer_27
    IF_SETHIDE(true, comp(1218, 170));  // skillguide:1x1_button_on_layer_28
    switch (int0) {
        case 8: {
            IF_SETHIDE(false, comp(1218, 21));  // skillguide:1x1_button_disabled_layer
            break;
        }
        case 28: {
            IF_SETHIDE(false, comp(1218, 29));  // skillguide:1x1_button_disabled_layer_27
            break;
        }
        case 1: {
            IF_SETHIDE(false, comp(1218, 37));  // skillguide:1x1_button_disabled_layer_1
            break;
        }
        case 6: {
            IF_SETHIDE(false, comp(1218, 45));  // skillguide:1x1_button_disabled_layer_2
            break;
        }
        case 22: {
            IF_SETHIDE(false, comp(1218, 53));  // skillguide:1x1_button_disabled_layer_7
            break;
        }
        case 16: {
            IF_SETHIDE(false, comp(1218, 61));  // skillguide:1x1_button_disabled_layer_8
            break;
        }
        case 11: {
            IF_SETHIDE(false, comp(1218, 70));  // skillguide:button_icon_crafting
            break;
        }
        case 5: {
            IF_SETHIDE(false, comp(1218, 77));  // skillguide:1x1_button_disabled_layer_6
            break;
        }
        case 26: {
            IF_SETHIDE(false, comp(1218, 85));  // skillguide:1x1_button_disabled_layer_10
            break;
        }
        case 25: {
            IF_SETHIDE(false, comp(1218, 93));  // skillguide:1x1_button_disabled_layer_25
            break;
        }
        case 21: {
            IF_SETHIDE(false, comp(1218, 101));  // skillguide:1x1_button_disabled_layer_22
            break;
        }
        case 17: {
            IF_SETHIDE(false, comp(1218, 109));  // skillguide:1x1_button_disabled_layer_16
            break;
        }
        case 15: {
            IF_SETHIDE(false, comp(1218, 117));  // skillguide:1x1_button_disabled_layer_12
            break;
        }
        case 19: {
            IF_SETHIDE(false, comp(1218, 125));  // skillguide:1x1_button_disabled_layer_18
            break;
        }
        case 9: {
            IF_SETHIDE(false, comp(1218, 133));  // skillguide:1x1_button_disabled_layer_11
            break;
        }
        case 23: {
            IF_SETHIDE(false, comp(1218, 141));  // skillguide:1x1_button_disabled_layer_23
            break;
        }
        case 27: {
            IF_SETHIDE(false, comp(1218, 149));  // skillguide:1x1_button_disabled_layer_26
            break;
        }
        case 4: {
            IF_SETHIDE(false, comp(1218, 158));  // skillguide:1x1_button_disabled_layer_17
            break;
        }
        case 13: {
            IF_SETHIDE(false, comp(1218, 166));  // skillguide:1x1_button_disabled_layer_3
            break;
        }
        case 29: {
            IF_SETHIDE(false, comp(1218, 174));  // skillguide:1x1_button_disabled_layer_28
            break;
        }
        case 7: {
            IF_SETHIDE(false, comp(1218, 182));  // skillguide:1x1_button_disabled_layer_15
            break;
        }
        case 3: {
            IF_SETHIDE(false, comp(1218, 190));  // skillguide:1x1_button_disabled_layer_13
            break;
        }
        case 12: {
            IF_SETHIDE(false, comp(1218, 198));  // skillguide:1x1_button_disabled_layer_20
            break;
        }
        case 20: {
            IF_SETHIDE(false, comp(1218, 206));  // skillguide:1x1_button_disabled_layer_21
            break;
        }
        case 14: {
            IF_SETHIDE(false, comp(1218, 214));  // skillguide:1x1_button_disabled_layer_5
            break;
        }
        case 2: {
            IF_SETHIDE(false, comp(1218, 222));  // skillguide:1x1_button_disabled_layer_4
            break;
        }
        case 24: {
            IF_SETHIDE(false, comp(1218, 230));  // skillguide:1x1_button_disabled_layer_24
            break;
        }
        case 10: {
            IF_SETHIDE(false, comp(1218, 238));  // skillguide:1x1_button_disabled_layer_14
            break;
        }
        case 18: {
            IF_SETHIDE(false, comp(1218, 13));  // skillguide:1x1_button_disabled_layer_19
            break;
        }
    };
    return;
}