//
function script17266(int0: number): number {
    var int1 = script3112();
    if ((varplayer_6601 < struct_getparam(int0, 6388))) {
        return 0;
    } else if (((varplayer_6601 > struct_getparam(int0, 6389)) && (struct_getparam(int0, 6389) != 0))) {
        return 0;
    };
    if ((((struct_getparam(int0, 7491) == true) && (PLATFORMTYPE() != 0)) && (PLATFORMTYPE() != 5))) {
        return 0;
    };
    if ((((struct_getparam(int0, 8846) == true) && (PLATFORMTYPE() != 3)) && (PLATFORMTYPE() != 2))) {
        return 0;
    };
    if (((struct_getparam(int0, 8716) == true) && (PLATFORMTYPE() != 1))) {
        return 0;
    };
    if ((((struct_getparam(int0, 8702) == false) && (script10946() == 1)) && (int1 == 1))) {
        return 0;
    };
    if (((struct_getparam(int0, 8703) == true) && (int1 == 0))) {
        return 0;
    };
    if (((struct_getparam(int0, 3292) != -1 as struct) && (script10881(struct_getparam(int0, 3292)) == 1))) {
        return 0;
    };
    if ((((struct_getparam(int0, 1345) != -1) && (struct_getparam(int0, 1345) != 0)) && (script7073(struct_getparam(int0, 1345)) == 2))) {
        return 0;
    };
    switch (int0) {
        case 44087: {
            if ((struct_getparam(int0, 4737) != -1 as dbrow)) {
                if (((script12115(struct_getparam(int0, 4737)) == 0) || (RANDOM(2) == 0))) {
                    return 0;
                };
            };
            break;
        }
        case 39677: {
            if (((((varbitplayer_31201 == 1) && (varbitplayer_31202 == 1)) && (varbitplayer_31203 == 1)) && (varbitplayer_31204 == 1))) {
                return 0;
            };
            break;
        }
        case 39679: {
            if (((((varbitplayer_33770 == 1) && (varbitplayer_33771 == 1)) && (varbitplayer_33772 == 1)) && (varbitplayer_33773 == 1))) {
                return 0;
            };
            break;
        }
        case 39685: {
            if ((((varbitplayer_32669 == 1) && (varbitplayer_32670 == 1)) && (varbitplayer_32671 == 1))) {
                return 0;
            };
            break;
        }
        case 35237: {
            if (((DATE_MINUTES() <= (DATE_MINUTES_FROMRUNEDAY(9018) + 720)) || (DATE_MINUTES() >= (DATE_MINUTES_FROMRUNEDAY(9028) + 720)))) {
                return 0;
            };
            if (((varbitplayer_45314 == 28) && (varplayer_9017 == 0))) {
                return 0;
            };
            if ((RANDOM(2) == 0)) {
                return 0;
            };
            break;
        }
        case 3448: {
            if ((RANDOM(4) == 0)) {
                return 0;
            };
            break;
        }
        case 48967: {
            if (((varbitplayer_3067 == 1) && (script18945() == 1))) {
                return 0;
            };
            break;
        }
        case 45627: {
            return script734(script18319());
        }
        case 45628:
        case 156:
        case 52419:
        case 6185:
        case 45626: {
            if ((script15757() == 1)) {
                return 0;
            };
            break;
        }
        case 45623: {
            if (((varbitplayer_24930 == 1) && (varbitplayer_52327 == 1))) {
                return 0;
            };
            break;
        }
        case 50245: {
            if ((varbitplayer_52956 == 1)) {
                return 0;
            };
            break;
        }
        case 49299: {
            return script18317();
        }
        case 2945:
        case 2946: {
            if ((varbitplayer_57723 == 1)) {
                return 0;
            };
            break;
        }
        case 52253:
        case 52254: {
            if ((varbitplayer_59835 == 1)) {
                return 0;
            };
            break;
        }
        case 51414: {
            return script649();
        }
        case 52663: {
            if ((varbitplayer_52956 == 1)) {
                return 0;
            };
            break;
        }
        case 48929: {
            if ((script15757() == 1)) {
                return 0;
            };
            break;
        }
        case 153: {
            if ((PLAYERMEMBER() == true)) {
                return 0;
            };
            break;
        }
        case 28313: {
            if (((((((((varbitplayer_60972 == 1) && (varbitplayer_60973 == 1)) && (varbitplayer_60974 == 1)) && (varbitplayer_60975 == 1)) && (varbitplayer_60976 == 1)) && (varbitplayer_60977 == 1)) && (varbitplayer_60978 == 1)) && (varbitplayer_60979 == 1))) {
                return 0;
            };
            return 1;
        }
        case 955: {
            if (((PLAYERMEMBER() == true) && (varbitplayer_1915 == 0))) {
                return 0;
            };
            break;
        }
    };
    return 1;
}