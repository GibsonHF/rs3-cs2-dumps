//
function script21676(): void {
    var string0 = "";
    var string1 = "";
    stack(int0);
    script21675();
    [string0, string1] = [];
    if ((STRING_LENGTH(string0) == 0)) {
        stack("");
        stack("");
        return;
    };
    stack(int0);
    script21669();
    var int1 = [];
    stack(int1);
    script21670();
    if (BRANCH_EQUALS(1)) {
        stack(`<col=32FA32>${string0}`);
        stack(string1);
        return;
    };
    var int2 = 0;
    var int3 = 0;
    stack(int1);
    script21687();
    [int2, int3] = [];
    if ((int3 == 0)) {
        stack(string0);
        stack(string1);
        return;
    };
    if ((STRING_LENGTH(string1) == 0)) {
        stack(`${string0} (${inttostring(int2, 10)}/${inttostring(int3, 10)})`);
        stack("");
        return;
    };
    stack(string1);
    script21457();
    string1 = script12292();
    stack(`${string0} (${inttostring(int2, 10)}/${inttostring(int3, 10)})`);
    stack(`${string1}<br><br>Progress: ${inttostring(int2, 10)}/${inttostring(int3, 10)}`);
    return;
}