var sum_to_n_a = function(n) {
    let y = 0;
    for (let i = 1; i <= n; i++)
        y += i;

    return y;
};

var sum_to_n_b = function(n) {
    return (n <= 1 ? 1 : (n + sum_to_n_b(n - 1)));
};

var sum_to_n_c = function(n) {
    return (n < 1 ? 0 : ((n * (n + 1)) / 2));
};