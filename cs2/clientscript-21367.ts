//
function script21367(): void {
    var string0 = dbrow_getfield(int0, 1605648, 0);
    script7918(int1, 8, 0, 0, 1, 1, 16384, 16384, 2, 2, -1);
    stack(int1);
    stack(2);
    stack(int0);
    stack(int2);
    stack(2);
    script21375();
    CC_SETOPBASE(string0);
    CC_SETOP(1, "Select");
    stack(21371);
    stack(-2147483645);
    stack(int1);
    stack(int0);
    CC_SETONOP("iii");
    CC_SETNOCLICKTHROUGH(true);
    script20481(int1, 14, 0, 0, 1, 1, 6554, 6554, 2, 2, 2195, inttostring((int1 + 1), 10), 16776960, 1, 1);
    return;
}