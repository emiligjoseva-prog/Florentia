const formMessage=(form,text,type="success")=>{
    let box=form.querySelector(".form-message");

    if(!box){
        box=document.createElement("div");
        box.className="form-message";
        form.appendChild(box);
    }

    box.className=`form-message ${type}`;
    box.textContent=text;
};

function requiredFields(form){
    return [...form.querySelectorAll("[required]")].every(el=>{
        const ok=el.value.trim();
        el.classList.toggle("invalid",!ok);
        return ok;
    });
}

function validEmail(v){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function validPhone(v){
    return /^[+0-9\s()-]{7,}$/.test(v);
}

function bindForms(){

    document.querySelectorAll('form[data-validate="contact"]').forEach(form=>{
        form.addEventListener("submit",e=>{
            e.preventDefault();

            if(!requiredFields(form))
                return formMessage(form,"Пополнете ги задолжителните полиња.","error");

            const email=form.querySelector('[type="email"]');

            if(!validEmail(email.value))
                return formMessage(form,"Внесете валидна email адреса.","error");

            form.reset();

            formMessage(
                form,
                "Ви благодариме! Вашата порака е успешно испратена."
            );
        });
    });

    document.querySelectorAll('form[data-validate="wedding"]').forEach(form=>{
        form.addEventListener("submit",e=>{
            e.preventDefault();

            if(!requiredFields(form))
                return formMessage(form,"Пополнете ги задолжителните полиња.","error");

            const email=form.querySelector('[type="email"]');

            if(email&&!validEmail(email.value))
                return formMessage(form,"Внесете валидна email адреса.","error");

            form.reset();

            formMessage(
                form,
                "Вашето барање е примено. Florentia ќе ви се јави со предлог понуда."
            );
        });
    });

    document.querySelectorAll('form[data-validate="newsletter"]').forEach(form=>{
        form.addEventListener("submit",e=>{
            e.preventDefault();

            const email=form.querySelector('input[type="email"]');

            if(!validEmail(email.value))
                return formMessage(form,"Внесете валидна email адреса.","error");

            form.reset();

            formMessage(form,"Добредојдовте во Florentia Notes.");
        });
    });

    document.querySelectorAll('form[data-validate="checkout"]').forEach(form=>{
        form.addEventListener("submit",e=>{
            e.preventDefault();

            if(!requiredFields(form))
                return formMessage(form,"Пополнете ги задолжителните полиња.","error");

            const email=form.querySelector('[type="email"]');
            const phone=form.querySelector('[type="tel"]');

            if(email&&!validEmail(email.value))
                return formMessage(form,"Внесете валидна email адреса.","error");

            if(phone&&!validPhone(phone.value))
                return formMessage(form,"Внесете валиден телефон.","error");

            localStorage.removeItem("florentia-cart");

            document.querySelector("#checkout-success")?.classList.add("show");
            form.classList.add("submitted");
        });
    });

    document.querySelectorAll("input,textarea,select").forEach(el=>{
        el.addEventListener("input",()=>{
            el.classList.remove("invalid");
        });
    });
}

document.addEventListener("DOMContentLoaded",bindForms);