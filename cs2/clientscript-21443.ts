//
function script21443(): void {
    var int5 = 27;
    var int6 = script15891(string0, int3, int5, 0);
    var int7 = 7829367;
    if ((int1 == -2)) {
        int7 = 16777215;
    } else if ((int1 == -1)) {
        int7 = script10495(6);
    };
    if ((int2 == 1)) {
        int7 = 16355874;
    };
    stack(0);
    stack(int0);
    var int0 = (int0 + 1);
    script20481(0, 0, 0, 0, 0, (int6 + 4), 1, 0, 2100, string0, int7, 0, 1);
    if ((strcmp(string1, "") != 0)) {
        CC_SETONMOUSEREPEAT(callback(script8799, string1, CC_GETLAYER(), CC_GETID()));
    };
    stack(int0);
    stack(((int4 + int6) + 4));
    return;
}