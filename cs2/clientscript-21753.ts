//
function script21753(): void {
    var int1 = script10405(int0);
    var int2 = struct_getparam(int1, 3503);
    var int3 = struct_getparam(int1, 3505);
    if (((IF_GETHIDE(int2) == false) && (IF_HASSUB(int3) == 1))) {
        stack(((IF_GETY(int2) + IF_GETHEIGHT(int2)) + 4));
        return;
    };
    stack(0);
    return;
}