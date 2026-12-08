//
function script20771(int0: number, int1: number, int2: number): void {
    var int3 = dbrow_findnext();
    var int4 = 0;
    var int5 = -1;
    var int6 = 0;
    var int7 = -1;
    var int8 = -1;
    while ((int3 != -1)) {
        int4 = dbrow_getfield(int3, 1515520, 0);
        int6 = dbrow_getfield(int3, 1515952, 0);
        int7 = dbrow_getfield(int3, 1515792, 0);
        int8 = dbrow_getfield(int3, 1515808, 0);
        if ((int6 == 0)) {
            if ((CC_FIND(int0, int4) == 1)) {
                stack(20772);
                stack(int0);
                stack(int1);
                stack(int2);
                stack(int3);
                stack(int4);
                unk11040("iiiii");
                CC_CALLONRESIZE();
                stack(-1);
                unk11040("");
            };
        } else if ((((int6 == 1) && (WORLDMAP_GETDISPLAYCOORD(int7) >= int8)) && (CC_FIND(int0, int4) == 1))) {
            stack(20772);
            stack(int0);
            stack(int1);
            stack(int2);
            stack(int3);
            stack(int4);
            unk11040("iiiii");
            CC_CALLONRESIZE();
            stack(-1);
            unk11040("");
        };
        int3 = dbrow_findnext();
    };
    return;
}