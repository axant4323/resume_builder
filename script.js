document.addEventListener('DOMContentLoaded', () => {
    // --- Centralized DOM Elements and Configuration ---
    const config = {
        form: document.getElementById('resumeForm'),
        photoInput: document.getElementById('photoInput'),
        nameInput: document.getElementById('name'),
        emailInput: document.getElementById('email'),
        phoneInput: document.getElementById('phone'),
        linkedinInput: document.getElementById('linkedin'),
        githubInput: document.getElementById('github'),
        profileSummaryInput: document.getElementById('profileSummary'),
        skillsInput: document.getElementById('skills'),

        educationContainer: document.getElementById('educationContainer'),
        experienceContainer: document.getElementById('experienceContainer'),
        customContainer: document.getElementById('customContainer'),

        addEducationBtn: document.getElementById('addEducationBtn'),
        addExperienceBtn: document.getElementById('addExperienceBtn'),
        addCustomBtn: document.getElementById('addCustomBtn'),
        clearFormBtn: document.getElementById('clearFormBtn'),
        downloadPdfBtn: document.getElementById('downloadPdfBtn'),

        progressBar: document.getElementById('progressBar'),
        bgColorInput: document.getElementById('bgColor'),
        textColorInput: document.getElementById('textColor'),
        
        preview: document.getElementById('resumePreview'),
        previewPhoto: document.getElementById('previewPhoto'),
        previewName: document.getElementById('previewName'),
        previewEmail: document.getElementById('previewEmail'),
        previewPhone: document.getElementById('previewPhone'),
        previewProfileSummary: document.getElementById('previewProfileSummary'),
        previewEducation: document.getElementById('previewEducation'),
        previewExperience: document.getElementById('previewExperience'),
        previewSkills: document.getElementById('previewSkills'),
        previewCustom: document.getElementById('previewCustom'),
        previewSocials: document.getElementById('previewSocials'),
        
        initialEducationHTML: document.getElementById('previewEducation').innerHTML,
        initialExperienceHTML: document.getElementById('previewExperience').innerHTML,
        initialSkillsHTML: document.getElementById('previewSkills').innerHTML,
        initialCustomHTML: document.getElementById('previewCustom').innerHTML,
        initialPhotoSrc: document.getElementById('previewPhoto').src,
        
        defaultBgColor: '#ffffff',
        defaultTextColor: '#1e293b'
    };

    // --- Core Functions ---

    // Function to create a new input entry with a remove button
    const createEntry = (container, templateHTML, focusSelector) => {
        const newEntry = document.createElement('div');
        newEntry.className = 'space-y-4';
        newEntry.innerHTML = `
            <div class="relative inner-entry-container">
                ${templateHTML}
                <button type="button" class="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors duration-200" title="Remove this entry">
                    <i class="fas fa-times-circle"></i>
                </button>
            </div>
        `;
        
        // Add event listener for the new remove button
        newEntry.querySelector('button').addEventListener('click', () => {
            newEntry.remove();
            updatePreview();
        });

        container.appendChild(newEntry);
        newEntry.querySelector(focusSelector)?.focus();
        updatePreview();
    };

    // Function to render the entire resume preview
    const updatePreview = () => {
        const {
            preview, bgColorInput, textColorInput, nameInput, previewName,
            emailInput, previewEmail, phoneInput, previewPhone, profileSummaryInput,
            previewProfileSummary, linkedinInput, githubInput, previewSocials,
            educationContainer, previewEducation, experienceContainer,
            previewExperience, skillsInput, previewSkills,
            customContainer, previewCustom, initialEducationHTML,
            initialExperienceHTML, initialSkillsHTML, initialCustomHTML,
        } = config;

        // Apply custom styles
        preview.style.backgroundColor = bgColorInput.value || config.defaultBgColor;
        preview.style.color = textColorInput.value || config.defaultTextColor;
        document.querySelectorAll('#resumePreview p, #resumePreview li').forEach(el => el.style.color = textColorInput.value);
        document.querySelectorAll('#resumePreview h2, #resumePreview h3, #resumePreview h4').forEach(el => el.style.color = textColorInput.value);
        document.querySelectorAll('#resumePreview .border-b').forEach(el => el.style.borderColor = textColorInput.value);
        document.querySelectorAll('#previewSkills > span').forEach(el => {
            el.style.backgroundColor = textColorInput.value + '20';
            el.style.color = textColorInput.value;
        });

        // Update Personal Info
        previewName.textContent = nameInput.value || 'Your Full Name';
        previewEmail.textContent = emailInput.value || 'youremail@example.com';
        previewPhone.textContent = phoneInput.value || '555-555-5555';
        previewProfileSummary.innerHTML = profileSummaryInput.value ? `<p>${profileSummaryInput.value}</p>` : `<p>This is a placeholder for your professional summary. Use this space to highlight your key skills, experiences, and career objectives.</p>`;
        
        let socialLinksHTML = '';
        if (linkedinInput.value.trim()) {
            socialLinksHTML += `<a href="${linkedinInput.value}" target="_blank" class="hover:text-indigo-500 transition-colors duration-200"><i class="fab fa-linkedin fa-lg"></i></a>`;
        }
        if (githubInput.value.trim()) {
            socialLinksHTML += `<a href="${githubInput.value}" target="_blank" class="hover:text-gray-500 transition-colors duration-200"><i class="fab fa-github fa-lg"></i></a>`;
        }
        previewSocials.innerHTML = socialLinksHTML;

        // Update Education section
        const educationEntries = Array.from(educationContainer.querySelectorAll('.education-entry'));
        const educationContent = educationEntries
            .filter(entry => Array.from(entry.querySelectorAll('input')).some(input => input.value.trim()))
            .map(entry => {
                const [degree, institution, year] = Array.from(entry.querySelectorAll('input')).map(input => input.value);
                return `
                    <div class="mb-2 transition-all duration-300">
                        <h4 class="font-medium text-gray-700">${degree || 'Degree/Course'}</h4>
                        <p class="text-gray-600 text-sm flex justify-between">
                            <span>${institution || 'Institution'}</span>
                            <span>${year || 'Year'}</span>
                        </p>
                    </div>
                `;
            }).join('');
        previewEducation.innerHTML = educationContent || initialEducationHTML;

        // Update Experience section
        const experienceEntries = Array.from(experienceContainer.querySelectorAll('.experience-entry'));
        const experienceContent = experienceEntries
            .filter(entry => Array.from(entry.querySelectorAll('input, textarea')).some(input => input.value.trim()))
            .map(entry => {
                const [title, company, date] = Array.from(entry.querySelectorAll('input')).map(input => input.value);
                const responsibilities = entry.querySelector('textarea').value.split('\n').map(line => `<li>${line.trim()}</li>`).join('');
                return `
                    <div class="mb-4 transition-all duration-300">
                        <h4 class="font-medium text-gray-700">${title || 'Job Title'}</h4>
                        <p class="text-gray-600 text-sm flex justify-between">
                            <span>${company || 'Company'}</span>
                            <span>${date || 'Start - End Date'}</span>
                        </p>
                        <ul class="list-disc list-inside text-gray-700 text-sm mt-1 ml-4">
                            ${responsibilities || '<li>Job responsibilities...</li>'}
                        </ul>
                    </div>
                `;
            }).join('');
        previewExperience.innerHTML = experienceContent || initialExperienceHTML;

        // Update Skills
        const skillsList = skillsInput.value.split(',').map(skill => skill.trim()).filter(skill => skill);
        const skillsContent = skillsList.map(skill => `
            <span class="bg-gray-200 text-sm px-3 py-1 rounded-full hover:bg-teal-200 transition-colors duration-200">${skill}</span>
        `).join('');
        previewSkills.innerHTML = skillsContent || initialSkillsHTML;

        // Update Custom Sections
        const customEntries = Array.from(customContainer.querySelectorAll('.custom-entry'));
        const customContent = customEntries
            .filter(entry => Array.from(entry.querySelectorAll('input, textarea')).some(input => input.value.trim()))
            .map(entry => {
                const title = entry.querySelector('input').value;
                const content = entry.querySelector('textarea').value.split('\n').map(line => `<p>${line.trim()}</p>`).join('');
                return `
                    <div class="mb-6 transition-all duration-300">
                        <h3 class="text-xl font-semibold border-b-2 border-indigo-600 pb-1 mb-2">${title || 'Custom Section'}</h3>
                        <div class="text-sm leading-relaxed">${content || 'Add your custom content here.'}</div>
                    </div>
                `;
            }).join('');
        previewCustom.innerHTML = customContent || initialCustomHTML;

        updateProgressBar();
    };

    // --- Progress Bar Function ---
    const updateProgressBar = () => {
        const formInputs = Array.from(config.form.querySelectorAll('input:not([type="color"]), textarea'));
        const totalFields = formInputs.length;
        const filledFields = formInputs.filter(input => input.value.trim() !== '').length;
        const progress = (filledFields / totalFields) * 100;
        config.progressBar.style.width = `${progress}%`;
    };
    
    // --- Helper to add new dynamic section (with remove button) ---
    const addDynamicSection = (container, templateHTML, focusSelector) => {
        const newEntry = document.createElement('div');
        newEntry.className = 'space-y-4';
        newEntry.innerHTML = `
            <div class="relative inner-entry-container">
                ${templateHTML}
                <button type="button" class="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors duration-200" title="Remove this entry">
                    <i class="fas fa-times-circle"></i>
                </button>
            </div>
        `;
        
        // Add event listener for the new remove button
        newEntry.querySelector('button').addEventListener('click', () => {
            newEntry.remove();
            updatePreview();
        });

        container.appendChild(newEntry);
        newEntry.querySelector(focusSelector)?.focus();
        updatePreview();
    };

    // --- Event Listeners ---
    config.form.addEventListener('input', updatePreview);
    config.form.addEventListener('change', updatePreview);
    
    config.photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                config.previewPhoto.src = event.target.result;
                updatePreview();
            };
            reader.readAsDataURL(file);
        }
    });

    config.addEducationBtn.addEventListener('click', () => {
        addDynamicSection(
            config.educationContainer,
            `
            <div class="education-entry flex flex-col md:flex-row gap-4">
                <input type="text" placeholder="Degree/Course" class="form-input w-full md:w-2/5">
                <input type="text" placeholder="Institution" class="form-input w-full md:w-2/5">
                <input type="text" placeholder="Year" class="form-input w-full md:w-1/5">
            </div>
            `,
            'input'
        );
    });

    config.addExperienceBtn.addEventListener('click', () => {
        addDynamicSection(
            config.experienceContainer,
            `
            <div class="experience-entry flex flex-col gap-4">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input type="text" placeholder="Job Title" class="form-input">
                    <input type="text" placeholder="Company" class="form-input">
                    <input type="text" placeholder="Start - End Date" class="form-input">
                </div>
                <textarea placeholder="Job Responsibilities" rows="3" class="form-input"></textarea>
            </div>
            `,
            'input'
        );
    });

    config.addCustomBtn.addEventListener('click', () => {
        addDynamicSection(
            config.customContainer,
            `
            <div class="custom-entry flex flex-col gap-4">
                <input type="text" placeholder="Custom Section Title" class="form-input">
                <textarea placeholder="Custom Content (e.g., certifications, awards, volunteer work)" rows="3" class="form-input"></textarea>
            </div>
            `,
            'input'
        );
    });

    config.clearFormBtn.addEventListener('click', () => {
        config.form.reset();
        config.educationContainer.innerHTML = `
            <div class="education-entry flex flex-col md:flex-row gap-4">
                <input type="text" placeholder="Degree/Course" class="form-input w-full md:w-2/5">
                <input type="text" placeholder="Institution" class="form-input w-full md:w-2/5">
                <input type="text" placeholder="Year" class="form-input w-full md:w-1/5">
            </div>
        `;
        config.experienceContainer.innerHTML = `
            <div class="experience-entry flex flex-col gap-4">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input type="text" placeholder="Job Title" class="form-input">
                    <input type="text" placeholder="Company" class="form-input">
                    <input type="text" placeholder="Start - End Date" class="form-input">
                </div>
                <textarea placeholder="Job Responsibilities" rows="3" class="form-input"></textarea>
            </div>
        `;
        config.customContainer.innerHTML = '';
        config.previewPhoto.src = config.initialPhotoSrc;
        config.bgColorInput.value = config.defaultBgColor;
        config.textColorInput.value = config.defaultTextColor;
        updatePreview();
    });

    config.downloadPdfBtn.addEventListener('click', () => {
        const element = config.preview;
        const name = config.nameInput.value || 'resume';
        html2pdf().from(element).save(`${name}.pdf`);
    });

    // Initial call to set up the preview and progress bar
    updatePreview();
});
