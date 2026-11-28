(() => {
  const values = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  const toRoman = (number) => {
    let result = "";
    values.forEach(([value, letter]) => {
      while (number >= value) {
        result += letter;
        number -= value;
      }
    });
    return result;
  };
  const convert = (input, separator = "") => {
    let digits = "";
    let output = "";
    let converted = false;
    const flush = () => {
      if (!digits) return;
      const number = Number(digits);
      if (number < 1 || number > 3999) throw new Error();
      output += toRoman(number);
      digits = "";
      converted = true;
    };
    for (const character of input.trim()) {
      if (/^[0-9]$/.test(character)) digits += character;
      else {
        flush();
        output += separator || character;
      }
    }
    flush();
    if (!converted) throw new Error();
    return output;
  };
  if (
    convert("12.25.2019") !== "XII.XXV.MMXIX" ||
    convert("4/9/1999") !== "IV/IX/MCMXCIX"
  )
    throw new Error("Roman numeral conversion check failed.");
  document.querySelectorAll("[data-roman-tool]").forEach((tool) => {
    const input = tool.querySelector("input");
    const output = tool.querySelector(".result");
    const separator = tool.querySelector("select");
    const previews = document.querySelectorAll("[data-roman-preview]");
    const render = () => {
      let result = "";
      let invalid = false;
      try {
        if (input.value.trim()) {
          result = convert(input.value, separator.value);
        }
      } catch {
        invalid = true;
      }
      output.textContent = invalid
        ? tool.dataset.error || "Enter at least one number from 1 to 3999."
        : result;
      output.classList.toggle("error", invalid);
      input.setAttribute("aria-invalid", String(invalid));
      previews.forEach((preview) => {
        preview.textContent = result;
      });
    };
    input.addEventListener("input", render);
    separator.addEventListener("change", render);
    render();
  });
})();
