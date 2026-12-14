//
function script13691(int0: number): void {
    var int1 = int0;
    if (((varbitplayer_27169 == 1) || (script6431() == 1))) {
        int1 = 0;
    };
    switch (int1) {
        case 0: {
            IF_SETPOSITION(0, 0, 2, 0, comp(1639, 3));  // slayer_count:slayer_window_wrapper
            break;
        }
        case 1: {
            IF_SETPOSITION(0, 0, 2, 2, comp(1639, 3));  // slayer_count:slayer_window_wrapper
            break;
        }
        case 2: {
            IF_SETPOSITION(0, 0, 0, 2, comp(1639, 3));  // slayer_count:slayer_window_wrapper
            break;
        }
        case 3: {
            IF_SETPOSITION(0, 0, 0, 0, comp(1639, 3));  // slayer_count:slayer_window_wrapper
            break;
        }
    };
    return;
}