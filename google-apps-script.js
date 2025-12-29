/**
 * Google Apps Script - Form Submission Handler
 * Deploy as Web App: Execute as "Me", Access: "Anyone"
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Spreadsheet
 * 2. Open Extensions > Apps Script
 * 3. Paste this code
 * 4. Click Deploy > New Deployment
 * 5. Select "Web app"
 * 6. Set "Execute as" to "Me"
 * 7. Set "Who has access" to "Anyone"
 * 8. Click Deploy and copy the URL
 * 9. Replace SCRIPT_URL in index.html with the copied URL
 */

function doPost(e) {
    try {
        // Handle both JSON body and form parameter
        let data;
        if (e.postData && e.postData.contents) {
            data = JSON.parse(e.postData.contents);
        } else if (e.parameter && e.parameter.data) {
            data = JSON.parse(e.parameter.data);
        } else {
            throw new Error('No data received');
        }

        const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

        // Define headers (first row of spreadsheet)
        const headers = [
            'timestamp',
            'nama_lengkap',
            'nomor_whatsapp',
            'usia',
            'domisili',
            'status_pernikahan',
            'jumlah_anak',
            'pendidikan_terakhir',
            'pengalaman_id_perusahaan',
            'pengalaman_id_posisi',
            'pengalaman_id_durasi',
            'masa_kerja_jepang',
            'jlpt',
            'toeic_score',
            'toefl_score',
            'ielts_score',
            'industri',
            'industri_lainnya',
            'posisi_kerja',
            'penggunaan_bahasa_jepang',
            'keahlian_spesifik',
            'tipe_perusahaan',
            'lingkungan_nyaman',
            'prioritas_kerja',
            'ekspektasi_gaji',
            'peran_tambahan',
            'tanggal_kepulangan',
            'tanggal_siap_kerja',
            'keahlian_teknis',
            'soft_skills',
            'soft_skill_lainnya',
            'komputer',
            'nilai_kerja',
            'nilai_kerja_lainnya',
            'bukti_value',
            'pencapaian_terbesar',
            'target_karir',
            'kekhawatiran',
            'pesan_khusus'
        ];

        // Initialize headers if sheet is empty
        if (sheet.getLastRow() === 0) {
            sheet.appendRow(headers);
        }

        // Build row data
        const row = headers.map(key => {
            const value = data[key];
            if (Array.isArray(value)) {
                return value.join(', ');
            }
            return value || '';
        });

        // Append data row
        sheet.appendRow(row);

        return ContentService
            .createTextOutput(JSON.stringify({ success: true, message: 'Data saved successfully' }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        return ContentService
            .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
            .setMimeType(ContentService.MimeType.JSON);
    }
}

function doGet(e) {
    return ContentService
        .createTextOutput('J EXPERT Form Submission Endpoint - Active')
        .setMimeType(ContentService.MimeType.TEXT);
}

/**
 * Test function to verify the script is working
 * Run this function manually to test
 */
function testSubmission() {
    const testData = {
        timestamp: new Date().toISOString(),
        nama_lengkap: 'Test User',
        nomor_whatsapp: '081234567890',
        usia: '25',
        domisili: 'Jakarta',
        status_pernikahan: 'single',
        jumlah_anak: '',
        pendidikan_terakhir: 'S1',
        pengalaman_id_perusahaan: 'PT Test',
        pengalaman_id_posisi: 'Staff',
        pengalaman_id_durasi: '2 tahun',
        masa_kerja_jepang: '3_tahun',
        jlpt: 'N2',
        toeic_score: '750',
        toefl_score: '',
        ielts_score: '',
        industri: ['manufaktur', 'konstruksi'],
        industri_lainnya: '',
        posisi_kerja: ['produksi'],
        penggunaan_bahasa_jepang: '100_persen',
        keahlian_spesifik: 'CNC Machine Operation',
        tipe_perusahaan: 'nikkei',
        lingkungan_nyaman: 'rekan_suportif',
        prioritas_kerja: 'gaji_standar',
        ekspektasi_gaji: '8000000',
        peran_tambahan: ['translator'],
        tanggal_kepulangan: '2025-03-15',
        tanggal_siap_kerja: '2025-04-01',
        keahlian_teknis: 'Welding, CNC',
        soft_skills: ['komunikatif', 'leadership'],
        soft_skill_lainnya: '',
        komputer: ['ms_word', 'ms_excel'],
        nilai_kerja: ['disiplin_waktu', 'kaizen'],
        nilai_kerja_lainnya: '',
        bukti_value: 'Reduced waste by 15%',
        pencapaian_terbesar: 'Employee of the Year',
        target_karir: 'Become supervisor',
        kekhawatiran: 'Different work standards',
        pesan_khusus: 'Ready to relocate'
    };

    // Simulate doPost
    const e = {
        postData: {
            contents: JSON.stringify(testData)
        }
    };

    const result = doPost(e);
    Logger.log(result.getContent());
}
