//
function script19423(int0: number, int1: number, int2: number, int3: number, int4: number): void {
    if ((script9908() == 1)) {
        if ((varclient_8613 == 3)) {
            stack(1);
            return;
        };
        if ((script8785() == 1)) {
            stack(1);
            return;
        };
        script19421();
        if (((varclient_8613 == 1) && (script14245() == 0))) {
            if ((script8314(17) == 17)) {
                varclient_8613 = 2;
            } else {
                script8311(17);
            };
        };
        stack(1);
        return;
    };
    if ((varclient_8613 == 3)) {
        varclient_8613 = 0;
        stack(1);
        return;
    };
    if ((varclient_8613 != 0)) {
        stack(0);
        stack(script19662());
        stack(1);
        return;
    };
    stack(0);
    return;
}