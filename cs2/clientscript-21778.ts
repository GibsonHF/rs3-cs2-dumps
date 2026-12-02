//
function script21778(): void {
    if ((int2 < 60)) {
        if ((STAT_BASE(enum_getvalue(0, 17, 681 as cs2enum, int2)) < int3)) {
            stack(0);
            return;
        };
        stack(1);
        return;
    };
    if ((int2 == 61)) {
        if ((script7073(int3) != 2)) {
            stack(0);
            return;
        };
        stack(1);
        return;
    };
    if ((int2 == 60)) {
        if ((script3227(int3) != 2)) {
            stack(0);
            return;
        };
        stack(1);
        return;
    };
    if ((int2 == 62)) {
        stack(script5812(struct_getparam(int0, 1268), int1));
        return;
    };
    stack(1);
    return;
}