//
function script21608(): void {
    var string0 = "null";
    if ((script2152(int2) == 0)) {
        string0 = `Level ${inttostring(int1, 10)} ${enum_getstring(680, int0)} is one of the requirements for <col=FFCB05>${script2103(int2)}</col>.`;
    } else {
        string0 = `You now have all the levels you need for <col=FFCB05>${script2103(int2)}</col>.`;
    };
    stack(string0);
    return;
}