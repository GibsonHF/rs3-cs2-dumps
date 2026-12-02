//
function script21429(): void {
    stack(int0);
    stack(int1);
    stack(int4);
    script21428();
    IF_SETONVARCTRANSMIT(callback(), int4);
    CC_DELETEALL(int2);
    CC_DELETEALL(int3);
    CC_DELETEALL(int4);
    CC_DELETEALL(int5);
    var string0 = "Details";
    script20480(int3, 0, 0, 0, 1, 0, 0, 40, 1, 0, 21334, string0, -1, 1, 1);
    CC_SETTEXTALIGN(1, 1, 12);
    CC_SETMAXLINES(2);
    IF_SETSIZE(0, 30, 1, 0, int3);
    var int7 = script5347(int4, 0, 0, 4, 0, 0, (IF_GETWIDTH(int1) - 24), 0, 2100, "Select a step or path to see more details.");
    IF_SETPOSITION(0, 42, 1, 0, int1);
    IF_SETSIZE(16, MAX(50, (int7 + 4)), 1, 0, int1);
    IF_SETSIZE(0, 0, 1, 1, int4);
    IF_SETSIZE(16, 0, 0, 1, int5);
    IF_SETSCROLLSIZE(0, 0, int4);
    IF_SETSCROLLPOS(0, 0, int4);
    return;
}