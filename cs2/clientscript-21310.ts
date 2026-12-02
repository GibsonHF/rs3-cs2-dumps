//
function script21310(): void {
    if ((int2 == 0)) {
        return;
    };
    switch (UI_GETCATEGORY(int0)) {
        case 1: {
            varbitclient_14902 = script12377(int1, 0, ENUM_GETOUTPUTCOUNT(9458 as cs2enum));
            break;
        }
        case 2: {
            varbitclient_14900 = script12377(int1, 0, ENUM_GETOUTPUTCOUNT(2418 as cs2enum));
            break;
        }
        case 3: {
            varbitclient_14898 = script12377(int1, 0, ENUM_GETOUTPUTCOUNT(2420 as cs2enum));
            break;
        }
        case 4: {
            varbitclient_14904 = script12377(int1, 0, ENUM_GETOUTPUTCOUNT(2422 as cs2enum));
            break;
        }
        default: {
            script12478(`Unexpected category: ${inttostring(UI_GETCATEGORY(int0), 10)}`);
            break;
        }
    };
    stack(0);
    stack(0);
    script21313();
    return;
}