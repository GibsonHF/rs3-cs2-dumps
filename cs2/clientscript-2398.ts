//
function script2398(int0: number, int1: number, string0: string, string1: string): void {
    if ((strcmp(string1, "") == 0)) {
        IF_SETTEXT("", int1);
    } else {
        IF_SETTEXT(`${string0} (Owner: ${string1})`, int1);
    };
    var int2 = script8049(int0, 72679443);
    IF_SETHIDE(false, int2);
    int2 = script8049(int0, 72679453);
    var int3 = script8049(int0, 72679454);
    var int4 = script8049(int0, 72679443);
    var int5 = 0;
    var int6 = 0;
    if ((script1891() == 1)) {
        int5 = 185;
        int6 = 155;
    } else {
        int5 = 155;
        int6 = 125;
    };
    IF_SETHIDE(false, int4);
    if ((IF_GETWIDTH(int2) < int6)) {
        IF_SETHIDE(true, int2);
        IF_SETHIDE(false, int3);
    } else {
        IF_SETHIDE(false, int2);
        IF_SETHIDE(true, int3);
    };
    return;
}