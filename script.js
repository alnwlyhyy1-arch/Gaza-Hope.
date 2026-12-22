
/* Gaza Hope Donation System */

// اختيار مبلغ التبرع

const amountButtons = document.querySelectorAll(".amount-btn");

const selectedAmount = document.getElementById("selectedAmount");

amountButtons.forEach(button => {

    button.addEventListener("click", function () {

        amountButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const amount = this.dataset.amount;

        selectedAmount.textContent = "$" + amount;

    });

});


// المبلغ الافتراضي

const defaultButton = document.querySelector('[data-amount="10"]');

if (defaultButton) {
    defaultButton.classList.add("active");
}


// نسخ عنوان المحفظة

const copyButton = document.getElementById("copyWallet");

if (copyButton) {

    copyButton.addEventListener("click", async function () {

        const walletAddress =
            "0xa4FFfEcA0D1De18d334016Cb734E7696B43B3204";

        const message = document.getElementById("copyMessage");

        try {

            await navigator.clipboard.writeText(walletAddress);

            message.textContent = "تم نسخ عنوان المحفظة بنجاح ✓";

        } catch (error) {

            message.textContent =
                "تعذر النسخ، يرجى نسخ العنوان يدوياً.";

        }

    });

}
