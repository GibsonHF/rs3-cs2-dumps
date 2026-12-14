//
function script2118(int0: number): void {
    if ((int0 == comp(1925, 12))) {  // toplevel_v2_combat_bar_mobile_revo:revo_bar_text
        IF_SETONVARTRANSMIT(callback(script12096, 10161, 13846, 13847, 13848, 13849, 5860, 627, 3680, 3680, 9), int0);
        if ((script1931() == 1)) {
            if ((varplayer_13847 == 1)) {
                IF_SETTEXT("M", int0);
            } else {
                IF_SETTEXT("S", int0);
            };
            return;
        };
    };
    if ((((int0 == comp(1430, 265) /*toplevel_v2_combat_bar:fullscreen_arrow_text*/) || (int0 == comp(1436, 12) /*toplevel_v2_parent_suboverlay_action_bar:fullscreen_arrow_text*/)) || (int0 == comp(640, 23) /*combatv2_actionbar:fullscreen_arrow_text*/))) {
        IF_SETONVARTRANSMIT(callback(script2120, -2147483645, 10160, 13846, 13847, 13848, 13849, 5860, 627, 3680, 3680, 9), int0);
        switch (int0) {
            case 93716745: {
                script16001(93716741, 93716740, 93716739, 93716738);
                break;
            }
            case 94109708: {
                script16001(94109706, 94109705, 94109704, 94109703);
                break;
            }
        };
        if ((script1931() == 1)) {
            if ((varplayer_13847 == 1)) {
                IF_SETTEXT("M", int0);
            } else {
                IF_SETTEXT("S", int0);
            };
            return;
        };
    };
    var int1 = 1;
    switch (int0) {
        case 109445133: {
            int1 = varbitplayer_29138;
            break;
        }
        case 109510669: {
            int1 = varbitplayer_29139;
            break;
        }
        case 109576202: {
            int1 = varbitplayer_29140;
            break;
        }
        case 109641738: {
            int1 = varbitplayer_29141;
            break;
        }
        case 126091450: {
            int1 = varbitplayer_38830;
            break;
        }
        case 126156812: {
            int1 = varbitplayer_38831;
            break;
        }
        case 37617685: {
            if ((script6431() == 1)) {
                int1 = varbitplayer_38830;
            } else {
                int1 = varbitplayer_1893;
            };
            break;
        }
        default: {
            int1 = varbitplayer_1893;
            break;
        }
    };
    if ((int1 == 31)) {
        IF_SETTEXT(".", int0);
    } else {
        IF_SETTEXT(inttostring(int1, 10), int0);
    };
    return;
}