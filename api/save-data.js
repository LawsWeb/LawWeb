// This function runs on Vercel's Edge/Serverless infrastructure
export default function handler(req, res) {
    if (req.method === 'POST') {
        const body = req.body;
        
        // Here is where you would normally connect to a database like MongoDB or Supabase
        // For now, it returns a success message to verify the connection works.

        res.status(200).json({ 
            success: true, 
            message: "Data successfully processed by Vercel backend.", 
            data: body 
        });
    } else {
        // Reject non-POST requests
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}