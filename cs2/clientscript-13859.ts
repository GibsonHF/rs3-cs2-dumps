//
function script13859(int0: number, int1: number, int2: number, int3: number): number {
    if ((int3 == 3)) {
        return 1;
    };
    if ((varbitplayer_27169 == 1)) {
        stack(int0);
        script21715();
        if (BRANCH_NOT(-1)) {
            return 4;
        };
        if ((int1 == 1)) {
            if ((((int0 == 32) && (script20117(-1) != -1)) && (IF_GETHIDE(struct_getparam(37398, 3503)) == 0))) {
                return 4;
            };
            return 1;
        } else if ((((varbitclient_22877 - 1) != int0) && ((varbitclient_60444 - 1) != int0))) {
            if ((((int0 == 32) && (script20117(-1) != -1)) && (IF_GETHIDE(struct_getparam(37398, 3503)) == 0))) {
                return 4;
            };
            return 1;
        };
        return 4;
    };
    if ((int1 == 1)) {
        if ((script8285(int2) == 1)) {
            if ((script8292(int2, -1) == 1)) {
                return 4;
            };
            return 1;
        };
        return 5;
    };
    if ((script8314(int0) == int0)) {
        return 4;
    };
    return 1;
}