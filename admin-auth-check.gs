/**
 * Qureshi Edits - Complete Backend Handler with Admin Auth
 */

// ============================================================
// CONFIG
// ============================================================
var ADMIN_PASSWORD_HASH = 'e75522944100fb6720e89cf575a90f96986747402e25e94c60ef3083b433dce1';
var SESSION_TIMEOUT_MS = 24 * 60 * 60 * 1000; // 24 hours

// Sheet IDs (update these with your actual sheet IDs)
var EDITORS_SHEET_ID = ''; // Add your Editors sheet ID
var LEADS_SHEET_ID = ''; // Add your Leads sheet ID

// ============================================================
// MAIN HANDLER
// ============================================================
function doPost(e) {
  // Check if this is an auth request (JSON) or form submission (url-encoded)
  var contentType = e.parameter['action'] || e.parameter['form_type'];

  // Auth check (comes as JSON)
  if (contentType === 'admin_auth_check') {
    return handleAuthCheck(e);
  }

  if (contentType === 'admin_validate_session') {
    return handleSessionValidate(e);
  }

  // Regular form submission
  return handleFormSubmission(e);
}

function doGet(e) {
  return ContentService.createTextOutput('Qureshi Edits Backend');
}

// ============================================================
// ADMIN AUTHENTICATION
// ============================================================

function handleAuthCheck(e) {
  try {
    // Parse JSON post body
    var passwordHash = null;
    if (e.postData && e.postData.contents) {
      var json = JSON.parse(e.postData.contents);
      passwordHash = json.password_hash;
    }

    if (!passwordHash) {
      return jsonResponse(false, 'No hash provided');
    }

    if (passwordHash === ADMIN_PASSWORD_HASH) {
      var sessionId = Utilities.getUuid();
      var timestamp = new Date().getTime();

      PropertiesService.getUserProperties().setProperty(
        'session_' + sessionId,
        '{"valid":true,"created":' + timestamp + ',"expires":' + (timestamp + SESSION_TIMEOUT_MS) + '}'
      );

      return jsonResponse(true, 'Auth successful', {
        session_id: sessionId,
        expires_at: timestamp + SESSION_TIMEOUT_MS
      });
    } else {
      return jsonResponse(false, 'Invalid credentials');
    }
  } catch(err) {
    return jsonResponse(false, err.toString());
  }
}

function handleSessionValidate(e) {
  try {
    var sessionId = e.parameter.session_id;

    if (!sessionId) {
      return jsonResponse(false, 'No session ID');
    }

    var sessionStr = PropertiesService.getUserProperties().getProperty('session_' + sessionId);

    if (!sessionStr) {
      return jsonResponse(false, 'Session not found');
    }

    var session = JSON.parse(sessionStr);

    if (new Date().getTime() > session.expires) {
      PropertiesService.getUserProperties().deleteProperty('session_' + sessionId);
      return jsonResponse(false, 'Session expired');
    }

    return jsonResponse(true, 'Session valid', {
      expires_at: session.expires
    });
  } catch(err) {
    return jsonResponse(false, err.toString());
  }
}

function jsonResponse(success, message, data) {
  var output = { success: success, result: success ? 'success' : 'error', message: message };
  if (data) {
    output.data = data;
  }
  return ContentService.createTextOutput(JSON.stringify(output))
    .setMimeType(ContentService.MimeType.JSON);
}

// ============================================================
// FORM HANDLERS (Original logic preserved)
// ============================================================

function handleFormSubmission(e) {
  try {
    // Extract form fields
    var formType = e.parameter.form_type || '';

    // Map to sheets
    var ssId, sheetName;
    if (formType === 'editor' || formType === 'editor_application') {
      ssId = EDITORS_SHEET_ID;
      sheetName = 'Editors';
    }
    else if (formType === 'trial_edit') {
      ssId = LEADS_SHEET_ID;
      sheetName = 'Trial Edit';
    }
    else if (formType === 'custom_quote') {
      ssId = LEADS_SHEET_ID;
      sheetName = 'Custom Quote';
    }
    else if (formType === 'price_list') {
      ssId = LEADS_SHEET_ID;
      sheetName = 'Price List';
    }
    else if (formType === 'review_verification') {
      ssId = LEADS_SHEET_ID;
      sheetName = 'Review Verification';
    }
    else if (formType === 'review_submission') {
      ssId = LEADS_SHEET_ID;
      sheetName = 'Review Submission';
    }
    else if (formType === 'issue_review_code') {
      ssId = LEADS_SHEET_ID;
      sheetName = 'Review Codes';
    }
    else {
      ssId = LEADS_SHEET_ID;
      sheetName = 'Leads';
    }

    var ss = SpreadsheetApp.openById(ssId);
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    // Build row data
    var rowData = [Utilities.formatDate(new Date(), "GMT+5:30", "yyyy-MM-dd HH:mm:ss")];

    switch(formType) {
      case 'trial_edit':
        rowData.push(
          e.parameter.name || '',
          e.parameter.email || '',
          e.parameter.channel || '',
          e.parameter.needs || '',
          e.parameter.footage || ''
        );
        break;
      case 'custom_quote':
        rowData.push(
          e.parameter.name || '',
          e.parameter.email || '',
          e.parameter.company || '',
          e.parameter.country || '',
          e.parameter.currency || '',
          e.parameter.services || '',
          e.parameter.video_type || '',
          e.parameter.videos_per_month || '',
          e.parameter.duration || '',
          e.parameter.budget || '',
          e.parameter.description || '',
          e.parameter.payment_method || '',
          e.parameter.deadline || ''
        );
        break;
      case 'price_list':
        rowData.push(
          e.parameter.name || '',
          e.parameter.email || '',
          e.parameter.needs || ''
        );
        break;
      case 'editor':
      case 'editor_application':
        rowData.push(
          e.parameter.name || '',
          e.parameter.email || '',
          e.parameter.whatsapp || '',
          e.parameter.country || '',
          e.parameter.software || '',
          e.parameter.experience || '',
          e.parameter.portfolio_links || '',
          e.parameter.availability || '',
          e.parameter.rate || '',
          e.parameter.notes || ''
        );
        break;
      case 'review_verification':
        rowData.push(e.parameter.client_code || '');
        break;
      case 'review_submission':
        rowData.push(
          e.parameter.name || '',
          e.parameter.channel_name || '',
          e.parameter.role || '',
          e.parameter.rating || '',
          e.parameter.text || '',
          e.parameter.channel_link || '',
          e.parameter.privacy_accepted || 'false'
        );
        break;
      case 'issue_review_code':
        rowData.push(
          e.parameter.client_name || '',
          e.parameter.client_email || '',
          e.parameter.project_details || ''
        );
        break;
      default:
        rowData.push('');
    }

    sheet.appendRow(rowData);

    // Generate review code if needed
    if (formType === 'issue_review_code') {
      var code = 'QE-' + Utilities.getUuid().substring(0, 8).toUpperCase();
      var link = 'https://qureshiedits.com/#reviews?code=' + code;
      sheet.appendRow([
        Utilities.formatDate(new Date(), "GMT+5:30", "yyyy-MM-dd HH:mm:ss"),
        code,
        e.parameter.client_name || '',
        e.parameter.client_email || '',
        e.parameter.project_details || ''
      ]);

      return ContentService.createTextOutput(JSON.stringify({
        result: 'success',
        code: code,
        link: link
      })).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({result:'success'})).setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({result:'error',message:err.toString()})).setMimeType(ContentService.MimeType.JSON);
  }
}

// ============================================================
// ADMIN DATA HANDLERS
// ============================================================

function saveAdminData(dataType, data) {
  // Placeholder - implement based on your needs
  return jsonResponse(true, 'Data saved', { type: dataType });
}

function getAdminData() {
  // Placeholder - implement based on your needs
  return jsonResponse(true, 'Data retrieved');
}

// ============================================================
// PASSWORD HASH GENERATOR (for testing)
// ============================================================
function getHashForPassword(password) {
  var bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    password,
    Utilities.Charset.UTF_8
  );
  var hexBytes = [];
  for (var i = 0; i < bytes.length; i++) {
    var b = bytes[i];
    var hex = (b < 0 ? b + 256 : b).toString(16);
    hexBytes.push(hex.length === 1 ? '0' + hex : hex);
  }
  return hexBytes.join('');
}
