//
function script21276(): void {
    if ((int0 == -1 as obj)) {
        stack(string0);
        stack(string1);
        return;
    };
    var string3 = OC_NAME(int0);
    if ((STRING_LENGTH(string3) == 0)) {
        stack(string0);
        stack(string1);
        return;
    };
    stack(`${string0}${string1}${string3}`);
    stack(string2);
    return;
}