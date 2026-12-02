//
function script21673(): void {
    script3824(int0);
    var int1 = [];
    if ((int1 == -1)) {
        stack("");
        return;
    };
    var int2 = 0;
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    [int2, int3, int4, int5] = script17429(int1);
    if (((int3 + int5) <= 0)) {
        stack("No steps available.");
        return;
    };
    var string0 = "";
    if (((int5 > 0) && (int3 > 0))) {
        stack(`${inttostring(int4, 10)}/${inttostring(int5, 10)} required and ${inttostring(int2, 10)}/${inttostring(int3, 10)} optional steps complete.`);
        return;
    };
    if ((int5 > 0)) {
        stack(int4);
        stack(int5);
        script21672();
        return;
    };
    stack(int2);
    stack(int3);
    script21672();
    return;
}