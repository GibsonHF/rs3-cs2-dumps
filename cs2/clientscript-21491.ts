//
function script21491(): void {
    stack(int3);
    script21517();
    var string0 = [];
    var int7 = ((int5 * int4) + ((int5 - 1) * int6));
    var int8 = (int3 * 2);
    var int9 = (int8 + 1);
    IF_CREATECHILD(3, 0, int8, int0);
    CC_SETPOSITION(int1, int2, 0, 0);
    CC_SETSIZE(int7, 20, 0, 0);
    CC_SETFILL(1);
    stack(int3);
    script21518();
    CC_SETCOLOUR();
    CC_SETTRANS(45);
    IF_CREATECHILD(4, 0, int9, int0);
    CC_SETPOSITION((int1 + 5), (int2 + 2), 0, 0);
    CC_SETSIZE((int7 - 10), 18, 0, 0);
    CC_SETTEXTFONT(56 as fontmetrics);
    CC_SETTEXTSHADOW(true);
    CC_SETTEXTALIGN(0, 1, 0);
    CC_SETCOLOUR(16777215);
    CC_SETTEXT(string0);
    return;
}