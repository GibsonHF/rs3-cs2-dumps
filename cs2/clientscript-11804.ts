//
function script11804(int0: number, int1: number): void {
    var int2 = -1;
    switch (int1) {
        case 127467736: {
            int2 = varbitplayer_38830;
            break;
        }
        case 127467696: {
            int2 = varbitplayer_38831;
            break;
        }
        default: {
            return;
        }
    };
    if ((int1 == 127467696)) {
        IF_SETONVARTRANSMIT(callback(script11804, int0, int1, 10161, 13846, 627, 3680, 3680, 5), int0);
        if ((script1931() == 1)) {
            script14141(int0, int1, 15426, -1, "Auto Revolution sets up this bar automatically.", int2, 0, 1, "Auto Revolution");
            return;
        };
    };
    if ((script11805(int2) == 1)) {
        int2 = 0;
    };
    script10428(int0, int1, 15426, -1, "Select which bar to display", int2, 0);
    return;
}