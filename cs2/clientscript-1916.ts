//
function script1916(): void {
    switch (int1) {
        case 1: {
            if ((item_getparam(int0, 2825) == 1)) {
                stack(int0);
                stack(int1);
                script1910();
                return;
            };
            stack(item_getparam(int0, 641));
            return;
        }
        case 2: {
            if ((item_getparam(int0, 2826) == 1)) {
                stack(int0);
                stack(int1);
                script1911();
                return;
            };
            stack(item_getparam(int0, 643));
            return;
        }
        case 3: {
            if ((item_getparam(int0, 2827) == 1)) {
                stack(int0);
                stack(int1);
                script1911();
                return;
            };
            stack(item_getparam(int0, 965));
            return;
        }
        case 17: {
            if ((item_getparam(int0, 8898) == 1)) {
                stack(int0);
                stack(int1);
                script1911();
                return;
            };
            stack(item_getparam(int0, 8881));
            return;
        }
    };
    stack(0);
    return;
}