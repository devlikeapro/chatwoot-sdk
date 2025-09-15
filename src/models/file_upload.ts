/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

import { Readable } from "stream";

export type file_upload = {
    /**
     * Name of the account
     */
    content?: Readable;
    filename?: string;
    /**
     * MIME type for the file part
     */
    mimetype?: string;
};
